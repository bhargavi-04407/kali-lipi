import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const detectLanguage = (text: string): "kn-IN" | "en-IN" | "hi-IN" => {
  if (/[\u0C80-\u0CFF]/.test(text)) return "kn-IN";
  if (/[\u0900-\u097F]/.test(text)) return "hi-IN";
  return "en-IN";
};

export const speak = (text: string, lang: "kn-IN" | "en-IN" | "hi-IN", onEnd?: () => void) => {
  if (!window.speechSynthesis) {
    console.error("Speech synthesis not supported");
    return;
  }
  
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  // Ensure we use the Indian variant for English if possible
  const speechLang = lang === "en-IN" ? "en-IN" : lang;
  utterance.lang = speechLang;
  utterance.rate = 0.9;
  
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  const setVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    // Prioritize exact match, then Indian accent variant for English, then partial match
    let voice = voices.find(v => v.lang === speechLang);
    
    if (!voice && speechLang === "en-IN") {
      // Look for any English voice with India in its name or lang tag if en-IN wasn't found exactly
      voice = voices.find(v => v.lang.includes("en-IN") || (v.name.includes("India") && v.lang.startsWith("en")));
    }

    if (!voice) {
      voice = voices.find(v => v.lang.startsWith(speechLang.split('-')[0]));
    }

    if (voice) {
      utterance.voice = voice;
    }
    window.speechSynthesis.speak(utterance);
  };

  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    setVoice();
  } else {
    // Chrome needs this event listener sometimes
    window.speechSynthesis.onvoiceschanged = () => {
      setVoice();
      window.speechSynthesis.onvoiceschanged = null; // Remove after first call
    };
    // Fallback in case onvoiceschanged doesn't trigger
    setTimeout(setVoice, 100);
  }
};

export const speakSegments = (text: string, onEnd?: () => void) => {
  if (!window.speechSynthesis) return;

  const segments = text.split(/[\n.]+/).filter(s => s.trim().length > 0);
  window.speechSynthesis.cancel();
  
  if (segments.length === 0) {
    onEnd?.();
    return;
  }

  let current = 0;
  const speakNext = () => {
    if (current >= segments.length) {
      onEnd?.();
      return;
    }
    const segment = segments[current];
    const lang = detectLanguage(segment);
    current++;
    speak(segment, lang, speakNext);
  };

  speakNext();
};

const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export const transcribeAudio = async (audioBlob: Blob, lang: string): Promise<string> => {
  try {
    const base64Data = await blobToBase64(audioBlob);
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType: audioBlob.type } },
          { text: `Transcribe this audio strictly in ${lang}. Return ONLY the transcribed text. If you can't hear anything or the audio is just noise, return an empty string.` }
        ]
      }
    });

    return response.text?.trim() || "";
  } catch (error) {
    console.error("Gemini transcription failed:", error);
    throw error;
  }
};

let activeRecognition: any = null;
let mediaRecorder: MediaRecorder | null = null;
let audioChunks: Blob[] = [];

export const startListening = (
  onResult: (text: string) => void, 
  onEnd: () => void, 
  lang: string = "kn-IN", 
  onError?: (error: string) => void,
  retryCount: number = 0
) => {
  // If we've hit max native retries, use Gemini fallback
  if (retryCount >= 3) {
    console.log("Switching to robust Gemini recording fallback...");
    startRecordingFallback(onResult, onEnd, lang, onError);
    return;
  }

  let isRetrying = false;

  if (activeRecognition && retryCount === 0) {
    try {
      activeRecognition.abort();
    } catch (e) {
      console.error("Error aborting previous recognition:", e);
    }
  }

  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.error("Speech recognition not supported in this browser.");
    onError?.("not-supported");
    return;
  }

  const recognition = new SpeechRecognition();
  activeRecognition = recognition;
  
  recognition.lang = lang;
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event: any) => {
    const text = event.results[0][0].transcript;
    console.log("Speech recognized:", text);
    onResult(text);
  };

  recognition.onerror = (event: any) => {
    console.error("Speech recognition error:", event.error);
    
    // Auto-retry with backoff on network failure
    if (retryCount < 5 && (event.error === 'network' || event.error === 'no-speech')) {
      isRetrying = true;
      const waitTime = Math.pow(1.5, retryCount) * 1000;
      console.log(`Error ${event.error} detected, retrying in ${waitTime}ms (Attempt ${retryCount + 1})...`);
      setTimeout(() => {
        startListening(onResult, onEnd, lang, onError, retryCount + 1);
      }, waitTime);
      return;
    }

    onError?.(event.error);
  };

  recognition.onend = () => {
    console.log("Speech recognition ended");
    if (activeRecognition === recognition) {
      activeRecognition = null;
    }
    // Only call onEnd if we are not in the process of retrying
    if (!isRetrying) {
      onEnd();
    }
  };

  try {
    // Avoid double start if it's already running somehow
    recognition.start();
  } catch (e: any) {
    console.error("Failed to start recognition:", e);
    if (e.name === 'InvalidStateError') {
       // already started, ignore
       return;
    }
    onError?.(e.message || "start-failed");
    onEnd();
  }
  
  return recognition;
};

const startRecordingFallback = async (
  onResult: (text: string) => void,
  onEnd: () => void,
  lang: string,
  onError?: (error: string) => void
) => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.ondataavailable = (event) => {
      audioChunks.push(event.data);
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
      stream.getTracks().forEach(track => track.stop());
      
      try {
        const text = await transcribeAudio(audioBlob, lang);
        if (text) {
          onResult(text);
        } else {
          console.log("No speech detected in fallback mode");
        }
      } catch (err: any) {
        onError?.(err.message || 'fallback-failed');
      } finally {
        onEnd();
      }
    };

    mediaRecorder.start();
    // Record for 6 seconds max for fallback
    setTimeout(() => {
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
      }
    }, 6000);

  } catch (err: any) {
    console.error("Fallback recording failed:", err);
    onError?.(err.message || 'permission-denied');
    onEnd();
  }
};
