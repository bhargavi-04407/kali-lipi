import React, { useState } from 'react';
import { lessonsData, Lesson } from '../data/lessons';
import { UI_TEXT } from '../constants';
import { BookOpen, CheckCircle, Play, Volume2, ArrowLeft, Trophy, Mic, CheckCircle2 } from 'lucide-react';
import { speak, speakSegments, startListening } from '../lib/voice';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Lessons() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [practicingId, setPracticingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ id: string, text: string, status: 'success' | 'partial' } | null>(null);

  const startPractice = (id: string, targetText: string) => {
    setPracticingId(id);
    setFeedback(null);
    startListening(
      (speech) => {
        const isMatch = speech.toLowerCase().includes(targetText.toLowerCase()) || 
                        targetText.toLowerCase().includes(speech.toLowerCase());
        setFeedback({ 
          id, 
          text: speech, 
          status: isMatch ? 'success' : 'partial' 
        });
        if (isMatch) {
          // Speak success message
          speak("ಅದ್ಭುತ! (Amazing!)", "kn-IN");
        }
      },
      () => setPracticingId(null),
      "kn-IN", // Assuming Kannada practice for main phrase
      (error) => {
        setPracticingId(null);
        if (error === 'not-allowed') {
          alert("Microphone access denied. Please open the app in a NEW TAB to grant permissions.");
        }
      }
    );
  };

  const toggleComplete = (id: string) => {
    setCompleted(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const renderLessonList = () => (
    <div className="space-y-8">
      {["Beginner", "Intermediate"].map((level) => {
        const levelLessons = lessonsData.filter(l => l.level === level);
        if (levelLessons.length === 0) return null;

        return (
          <div key={level} className="space-y-4">
            <h3 className={cn(
              "text-xl font-black uppercase tracking-wider flex items-center gap-2",
              level === "Beginner" ? "text-green-600" : level === "Intermediate" ? "text-blue-600" : "text-purple-600"
            )}>
              <div className="w-2 h-8 rounded-full bg-current" />
              {level === "Beginner" ? UI_TEXT.kn.beginner : level === "Intermediate" ? UI_TEXT.kn.intermediate : UI_TEXT.kn.advanced}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {levelLessons.map((lesson) => (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  key={lesson.id}
                  onClick={() => setSelectedLesson(lesson)}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 text-left group hover:border-indigo-200 transition-all"
                >
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                    completed.includes(lesson.id) ? "bg-green-100 text-green-600" : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"
                  )}>
                    {completed.includes(lesson.id) ? <CheckCircle className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{lesson.titleKn}</h4>
                    <p className="text-xs text-gray-400 font-medium">{lesson.title}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderLessonDetail = (lesson: Lesson) => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
    >
      <div className="bg-indigo-600 p-6 text-white">
        <div className="flex justify-between items-start mb-4">
          <button 
            onClick={() => setSelectedLesson(null)}
            className="flex items-center gap-2 text-indigo-100 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            ಹಿಂದಕ್ಕೆ
          </button>
          <button 
            onClick={() => {
              const fullText = lesson.content.map(c => `${c.kn}. ${c.en}. ${c.hi}.`).join('\n');
              speakSegments(fullText);
            }}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
          >
            <Volume2 className="w-4 h-4" />
            ಪಾಠವನ್ನು ಕೇಳಿ
          </button>
        </div>
        <h2 className="text-3xl font-black mb-2">{lesson.titleKn}</h2>
        <p className="text-indigo-100 font-medium">{lesson.descriptionKn}</p>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid gap-4">
          {lesson.content.map((item, i) => (
            <div key={i} className="flex flex-col gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:bg-white hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="text-2xl font-bold text-gray-800 mb-2">{item.kn}</div>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-blue-600 uppercase">EN</span>
                      <span className="font-semibold text-blue-900">{item.en}</span>
                      <button onClick={() => speak(item.en, "en-IN")} className="text-blue-300 hover:text-blue-600">
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 border-l pl-4 border-gray-200">
                      <span className="text-xs font-bold text-orange-600 uppercase">HI</span>
                      <span className="font-semibold text-orange-900">{item.hi}</span>
                      <button onClick={() => speak(item.hi, "hi-IN")} className="text-orange-300 hover:text-orange-600">
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => speak(item.kn, "kn-IN")}
                    className="p-3 rounded-xl bg-white text-gray-400 hover:text-indigo-600 hover:shadow-sm transition-all"
                    title="Listen"
                  >
                    <Volume2 className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={() => startPractice(item.id || `${i}`, item.kn)}
                    className={cn(
                      "p-3 rounded-xl transition-all",
                      practicingId === (item.id || `${i}`)
                        ? "bg-red-100 text-red-600 animate-pulse" 
                        : "bg-green-50 text-green-600 hover:bg-green-100"
                    )}
                    title="Practice Speaking"
                  >
                    <Mic className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {feedback && feedback.id === (item.id || `${i}`) && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-medium flex items-center justify-between",
                    feedback.status === 'success' ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                  )}
                >
                  <div className="flex items-center gap-2">
                    {feedback.status === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    <span>ನೀವು ಹೇಳಿದ್ದು: "{feedback.text}"</span>
                  </div>
                  <span>{feedback.status === 'success' ? 'ಸರಿಯಾಗಿದೆ! (Correct!)' : 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ (Try Again)'}</span>
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            toggleComplete(lesson.id);
            setSelectedLesson(null);
          }}
          className={cn(
            "w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2",
            completed.includes(lesson.id) 
              ? "bg-green-100 text-green-600" 
              : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200"
          )}
        >
          {completed.includes(lesson.id) ? (
            <>
              <Trophy className="w-6 h-6" />
              ಪೂರ್ಣಗೊಂಡಿದೆ!
            </>
          ) : (
            "ಮುಗಿಸಿ"
          )}
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        {selectedLesson ? renderLessonDetail(selectedLesson) : renderLessonList()}
      </AnimatePresence>
    </div>
  );
}
