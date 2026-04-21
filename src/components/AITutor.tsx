import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { UI_TEXT } from '../constants';
import { Mic, Send, Bot, User, Loader2, Volume2, VolumeX } from 'lucide-react';
import { startListening, speak, speakSegments } from '../lib/voice';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ AI ಶಿಕ್ಷಕ. ನೀವು ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಹಿಂದಿ ಕಲಿಯಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ನೀವು ಕನ್ನಡದಲ್ಲಿ ಏನಾದರೂ ಕೇಳಬಹುದು.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isAutoSpeak, setIsAutoSpeak] = useState(true);
  const [voiceLang, setVoiceLang] = useState<'kn-IN' | 'hi-IN'>('kn-IN');
  const [scenario, setScenario] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scenarios = [
    { id: 'doctor', label: 'ವೈದ್ಯರ ಬಳಿ (At the Doctor)', prompt: 'Act as a doctor. I am a patient. Let\'s have a conversation in English/Hindi. Provide Kannada translations.' },
    { id: 'market', label: 'ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ (At the Market)', prompt: 'Act as a shopkeeper. I am a customer. Let\'s bargain in English/Hindi. Provide Kannada translations.' },
    { id: 'interview', label: 'ಉದ್ಯೋಗ ಸಂದರ್ಶನ (Job Interview)', prompt: 'Act as an interviewer. I am a candidate. Let\'s have a job interview in English. Provide Kannada translations.' },
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const startScenario = (s: typeof scenarios[0]) => {
    setScenario(s.id);
    const initialMsg: Message = { role: 'model', text: `ಸರಿ! ನಾವು "${s.label}" ಸನ್ನಿವೇಶವನ್ನು ಪ್ರಾರಂಭಿಸೋಣ. ನಾನು ಸಿದ್ಧನಿದ್ದೇನೆ. ನೀವು ಪ್ರಾರಂಭಿಸಿ!` };
    setMessages([initialMsg]);
  };

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const newMessages: Message[] = [...messages, { role: 'user', text: messageText }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const selectedScenario = scenarios.find(s => s.id === scenario);
      const systemPrompt = selectedScenario 
        ? `${selectedScenario.prompt} Respond in English/Hindi and provide Kannada explanation.`
        : `You are a helpful language tutor for Kannada speakers learning English and Hindi. 
          The user will input in Kannada. 
          You should respond in English or Hindi (depending on context or request) and provide a Kannada explanation.
          Provide corrections if the user makes mistakes.
          Keep responses simple and encouraging.
          Use Markdown for formatting.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: newMessages.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
        config: {
          systemInstruction: systemPrompt,
        }
      });

      const aiResponse = response.text || 'ಕ್ಷಮಿಸಿ, ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ.';
      setMessages([...newMessages, { role: 'model', text: aiResponse }]);

      if (isAutoSpeak) {
        // Clean markdown for speech
        const cleanText = aiResponse.replace(/[*#_`]/g, '');
        speakSegments(cleanText);
      }
    } catch (error) {
      console.error(error);
      setMessages([...newMessages, { role: 'model', text: 'ದೋಷ ಸಂಭವಿಸಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    setIsListening(true);
    startListening(
      (text) => {
        handleSend(text);
      },
      () => {
        setIsListening(false);
      },
      voiceLang,
      (error) => {
        setIsListening(false);
        if (error === 'not-allowed') {
          alert("Microphone access denied. Please open the app in a NEW TAB to grant permissions.");
        } else if (error === 'network') {
          alert("Network error: The browser can't reach the speech recognition service. This often happens if the connection is slow or restricted. Please retry in a few seconds.");
        }
      }
    );
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-indigo-600 p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bot className="w-6 h-6" />
          <h2 className="font-bold text-lg">{UI_TEXT.kn.aiTutor}</h2>
          <button 
            onClick={() => setIsAutoSpeak(!isAutoSpeak)}
            className={cn(
              "flex items-center gap-1 px-2 py-1 rounded text-[10px] uppercase font-bold transition-all",
              isAutoSpeak ? "bg-white/30 text-white" : "bg-white/10 text-white/50"
            )}
          >
            {isAutoSpeak ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
            {isAutoSpeak ? "Auto-ON" : "Auto-OFF"}
          </button>
        </div>
        {scenario && (
          <button 
            onClick={() => { setScenario(null); setMessages([{ role: 'model', text: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ AI ಶಿಕ್ಷಕ. ನೀವು ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಹಿಂದಿ ಕಲಿಯಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.' }]); }}
            className="text-xs bg-white/20 px-2 py-1 rounded hover:bg-white/30 transition-colors"
          >
            ಸನ್ನಿವೇಶ ಬದಲಿಸಿ
          </button>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {!scenario && messages.length === 1 && (
          <div className="grid gap-3 mb-6">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">ಸಂಭಾಷಣೆ ಸನ್ನಿವೇಶವನ್ನು ಆರಿಸಿ:</p>
            {scenarios.map(s => (
              <button
                key={s.id}
                onClick={() => startScenario(s)}
                className="bg-white p-4 rounded-xl border border-gray-200 text-left hover:border-indigo-500 hover:shadow-md transition-all group"
              >
                <div className="font-bold text-gray-800 group-hover:text-indigo-600">{s.label}</div>
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}>
            <div className={cn(
              "max-w-[80%] p-3 rounded-2xl shadow-sm relative group",
              m.role === 'user' ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white text-gray-800 rounded-tl-none border border-gray-200"
            )}>
              {m.role === 'model' && (
                <button 
                  onClick={() => {
                    const cleanText = m.text.replace(/[*#_`]/g, '');
                    speakSegments(cleanText);
                  }}
                  className="absolute -right-10 top-0 p-2 text-gray-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
              <div className="flex items-center gap-2 mb-1 opacity-70 text-xs font-medium">
                {m.role === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                {m.role === 'user' ? 'ನೀವು' : 'AI ಶಿಕ್ಷಕ'}
              </div>
              <div className="prose prose-sm max-w-none prose-indigo">
                <ReactMarkdown>{m.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-200 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
              <span className="text-sm text-gray-500">ಯೋಚಿಸುತ್ತಿದೆ...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
        <div className="flex flex-col gap-1">
          <button
            onClick={handleVoiceInput}
            className={cn(
              "p-3 rounded-xl transition-all",
              isListening ? "bg-red-100 text-red-600 animate-pulse" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            <Mic className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setVoiceLang(voiceLang === 'kn-IN' ? 'hi-IN' : 'kn-IN')}
            className="text-[10px] font-bold text-gray-400 hover:text-indigo-600 transition-colors uppercase text-center"
            title={voiceLang === 'kn-IN' ? 'Switch to Hindi' : 'Switch to Kannada'}
          >
            {voiceLang === 'kn-IN' ? 'KN' : 'HI'}
          </button>
        </div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder={UI_TEXT.kn.chatPlaceholder}
          className="flex-1 bg-gray-100 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
        />
        <button
          onClick={() => handleSend()}
          disabled={isLoading || !input.trim()}
          className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-all"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
