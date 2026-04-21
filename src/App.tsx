import React, { useState } from 'react';
import { UI_TEXT } from './constants';
import Dictionary from './components/Dictionary';
import Lessons from './components/Lessons';
import AITutor from './components/AITutor';
import ThreeDTeacher from './components/ThreeDTeacher';
import { Book, GraduationCap, MessageSquare, Languages, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

type Tab = 'dictionary' | 'lessons' | 'tutor' | 'teacher';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('lessons');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [streak, setStreak] = useState(5); // Mock streak
  const [xp, setXp] = useState(1250); // Mock XP
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  React.useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const wordOfTheDay = {
    kn: "ಪರಿಶ್ರಮ",
    en: "Perseverance / Hard work",
    hi: "परिश्रम (Parishram)",
    meaning: "ಯಾವುದೇ ಕಷ್ಟ ಬಂದರೂ ಗುರಿ ಮುಟ್ಟುವವರೆಗೆ ಪ್ರಯತ್ನಿಸುವುದು."
  };

  const tabs = [
    { id: 'lessons', label: UI_TEXT.kn.lessons, icon: GraduationCap, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { id: 'dictionary', label: UI_TEXT.kn.dictionary, icon: Book, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'teacher', label: "3D ಬೋಧಕ", icon: Sparkles, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { id: 'tutor', label: UI_TEXT.kn.aiTutor, icon: MessageSquare, color: 'text-pink-600', bg: 'bg-pink-50' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans pb-24 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-600 rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <Languages className="text-white w-6 h-6 md:w-7 md:h-7" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-black tracking-tight text-indigo-950 leading-none">
                  {UI_TEXT.kn.title}
                </h1>
                <p className="text-[8px] md:text-[10px] uppercase font-bold tracking-widest text-indigo-400 mt-1">
                  Kali-Lipi Learning
                </p>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all",
                    activeTab === tab.id 
                      ? "bg-white text-indigo-600 shadow-sm" 
                      : "text-slate-500 hover:text-slate-900 hover:bg-white/50"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2 md:gap-4">
              <div className="flex items-center gap-1 md:gap-1.5 bg-orange-50 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full border border-orange-100">
                <span className="text-orange-600 font-black text-xs md:text-base">🔥 {streak}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                <span className="text-blue-600 font-black text-xs md:text-base">✨ {xp} XP</span>
              </div>
              {deferredPrompt && (
                <button 
                  onClick={handleInstallClick}
                  className="bg-indigo-600 text-white p-2 rounded-xl shadow-md hover:bg-indigo-700 transition-all flex items-center gap-2 text-xs font-bold"
                >
                  Install
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all rounded-xl",
                activeTab === tab.id ? tab.color : "text-slate-400"
              )}
            >
              <div className={cn(
                "p-1 rounded-lg transition-all",
                activeTab === tab.id ? tab.bg : ""
              )}>
                <tab.icon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold tracking-tight">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 leading-tight">
                {activeTab === 'lessons' && "ನಿಮ್ಮ ಕಲಿಕೆಯ ಪಯಣ ಇಲ್ಲಿಂದ ಆರಂಭವಾಗಲಿ"}
                {activeTab === 'dictionary' && "ಹೊಸ ಪದಗಳನ್ನು ಅನ್ವೇಷಿಸಿ"}
                {activeTab === 'teacher' && "3D ಬೋಧಕರಿಂದ ಕಲಿಯಿರಿ"}
                {activeTab === 'tutor' && "AI ಶಿಕ್ಷಕರೊಂದಿಗೆ ಸಂಭಾಷಣೆ ನಡೆಸಿ"}
              </h2>
              <p className="text-lg text-slate-500 font-medium max-w-2xl">
                {UI_TEXT.kn.subtitle}
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 rounded-3xl text-white shadow-xl shadow-indigo-200"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">ದಿನದ ಪದ</span>
            </div>
            <h3 className="text-3xl font-black mb-1">{wordOfTheDay.kn}</h3>
            <div className="space-y-1 mb-4">
              <p className="text-indigo-100 font-bold">EN: {wordOfTheDay.en}</p>
              <p className="text-indigo-100 font-bold">HI: {wordOfTheDay.hi}</p>
            </div>
            <p className="text-sm text-indigo-200 italic border-t border-white/10 pt-4">
              "{wordOfTheDay.meaning}"
            </p>
          </motion.div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'lessons' && <Lessons />}
              {activeTab === 'dictionary' && <Dictionary />}
              {activeTab === 'teacher' && <ThreeDTeacher />}
              {activeTab === 'tutor' && <AITutor />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Languages className="text-indigo-600 w-6 h-6" />
            <span className="font-black text-xl text-indigo-950">{UI_TEXT.kn.title}</span>
          </div>
          <p className="text-slate-400 text-sm font-medium">
            © 2026 ಕಲಿ-ಲಿಪಿ. ಕನ್ನಡದ ಮೂಲಕ ಜಗತ್ತನ್ನು ಕಲಿಯಿರಿ.
          </p>
        </div>
      </footer>
    </div>
  );
}
