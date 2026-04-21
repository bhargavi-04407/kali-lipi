import React, { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, PerspectiveCamera, OrbitControls, Stage } from '@react-three/drei';
import * as THREE from 'three';
import { UI_TEXT } from '../constants';
import { speak, startListening } from '../lib/voice';
import { GoogleGenAI } from "@google/genai";
import { Mic, BookOpen, Send, Loader2, Languages, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

function Avatar({ isSpeaking }: { isSpeaking: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      if (isSpeaking) {
        // Pulse/Vibrate when speaking
        const scale = 1 + Math.sin(state.clock.elapsedTime * 20) * 0.05;
        meshRef.current.scale.set(scale, scale, scale);
      } else {
        meshRef.current.scale.set(1, 1, 1);
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#4F46E5"
          speed={isSpeaking ? 5 : 2}
          distort={0.4}
          roughness={0}
          metalness={0.8}
        />
      </mesh>
      {/* Eyes */}
      <mesh position={[0.4, 0.4, 0.7]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.4, 0.4, 0.7]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
      </mesh>
      {/* Pupils */}
      <mesh position={[0.4, 0.4, 0.85]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[-0.4, 0.4, 0.85]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="black" />
      </mesh>
    </Float>
  );
}

export default function ThreeDTeacher() {
  const [topic, setTopic] = useState('');
  const [lang, setLang] = useState<'kn-IN' | 'en-IN' | 'hi-IN'>('kn-IN');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTeaching, setIsTeaching] = useState(false);
  const [content, setContent] = useState('');
  const [isListening, setIsListening] = useState(false);

  const startVoiceInput = () => {
    setIsListening(true);
    startListening(
      (text) => setTopic(text),
      () => setIsListening(false),
      lang,
      (error) => {
        setIsListening(false);
        if (error === 'not-allowed') {
          alert("Microphone access denied. Please open the app in a NEW TAB to grant permissions.");
        } else if (error === 'network') {
          alert("Network error: The browser can't reach the speech recognition service. This often happens if the connection is slow or restricted. Please retry in a few seconds.");
        } else {
          alert(`Speech error: ${error}. Please check your microphone.`);
        }
      }
    );
  };

  const handleTeach = async () => {
    if (!topic.trim()) return;
    setIsTeaching(true);
    setContent('');
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: 'user', parts: [{ text: `Teach me about "${topic}" in ${lang === 'kn-IN' ? 'Kannada' : lang === 'hi-IN' ? 'Hindi' : 'English'}. Keep it simple, educational, and use about 3-5 short sentences. Do not use complex formatting.` }] }],
      });

      const text = response.text || "I couldn't generate a lesson on that topic.";
      setContent(text);
      
      // Start speaking
      setIsSpeaking(true);
      speak(text, lang, () => setIsSpeaking(false));
    } catch (error) {
      console.error(error);
      setContent("Error generating content.");
    } finally {
      setIsTeaching(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[600px]">
      <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative border-4 border-slate-800">
        <Canvas shadows gl={{ antialias: true }}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <Suspense fallback={null}>
            <Avatar isSpeaking={isSpeaking} />
            <OrbitControls enableZoom={false} autoRotate={!isSpeaking} autoRotateSpeed={0.5} />
            <Stage environment="city" intensity={0.6} />
          </Suspense>
          <gridHelper args={[20, 20, 0x444444, 0x222222]} position={[0, -2, 0]} />
        </Canvas>
        <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
          <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
          <span className="text-white text-xs font-bold uppercase tracking-widest">3D AI ಬೋಧಕ (3D Teacher)</span>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100 flex-1 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">ಯಾವುದೇ ವಿಷಯವನ್ನು ಕಲಿಯಿರಿ</h3>
              <p className="text-xs text-gray-500">Learn any topic in your language</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">ವಿಷಯ (Topic)</label>
              <div className="relative group">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="उदा: Nature, Science, Cricket..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-5 pr-14 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-lg"
                />
                <button
                  onClick={startVoiceInput}
                  disabled={isListening}
                  className={cn(
                    "absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-xl transition-all",
                    isListening 
                      ? "bg-red-100 text-red-600 animate-pulse" 
                      : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
                  )}
                  title="Speak the topic"
                >
                  <Mic className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              {[
                { id: 'kn-IN', label: 'ಕನ್ನಡ (KN)', lang: 'Kannada' },
                { id: 'en-IN', label: 'English (EN)', lang: 'English' },
                { id: 'hi-IN', label: 'हिंदी (HI)', lang: 'Hindi' }
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLang(l.id as any)}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-bold text-sm transition-all border",
                    lang === l.id 
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100" 
                      : "bg-gray-50 border-gray-100 text-gray-500 hover:bg-white"
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <button
              onClick={handleTeach}
              disabled={isTeaching || !topic.trim()}
              className="w-full bg-indigo-600 text-white rounded-2xl py-5 font-black text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isTeaching ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  ಕಲಿಸಿ (Teach Me)
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex-1 bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100/50 overflow-y-auto">
            <AnimatePresence mode="wait">
              {content ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="prose prose-indigo"
                >
                  <p className="text-gray-800 text-lg leading-relaxed font-medium">
                    {content}
                  </p>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 italic text-sm">
                  <BookOpen className="w-12 h-12 mb-3 opacity-20" />
                  ಇಲ್ಲಿ ನಿಮ್ಮ ಪಾಠ ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತದೆ
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
