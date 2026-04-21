import React, { useState } from 'react';
import { lessonsData } from '../data/lessons';
import { UI_TEXT } from '../constants';
import { Trophy, CheckCircle2, XCircle, ArrowRight, RefreshCcw, Mic, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { startListening, speak } from '../lib/voice';

export default function Practice() {
  const [mode, setMode] = useState<'mcq' | 'speaking'>('mcq');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');

  // Generate questions from lessons data
  const questions = lessonsData.flatMap(l => l.content).slice(0, 10).map(item => {
    const options = [item.en, ...lessonsData.flatMap(l => l.content)
      .filter(x => x.en !== item.en)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map(x => x.en)].sort(() => 0.5 - Math.random());
    
    return {
      question: item.kn,
      answer: item.en,
      options
    };
  });

  const handleAnswer = (option: string) => {
    setSelectedAnswer(option);
    const correct = option.toLowerCase().trim() === questions[currentQuestion].answer.toLowerCase().trim();
    setIsCorrect(correct);
    if (correct) setScore(score + 1);

    setTimeout(() => {
      const next = currentQuestion + 1;
      if (next < questions.length) {
        setCurrentQuestion(next);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setSpokenText('');
      } else {
        setShowScore(true);
      }
    }, 1500);
  };

  const handleSpeak = () => {
    setIsListening(true);
    startListening(
      (text) => {
        setSpokenText(text);
        handleAnswer(text);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const reset = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setSpokenText('');
  };

  if (showScore) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-12 rounded-3xl shadow-2xl text-center border border-gray-100"
      >
        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy className="w-12 h-12 text-yellow-600" />
        </div>
        <h2 className="text-3xl font-black text-gray-800 mb-2">ಅಭಿನಂದನೆಗಳು!</h2>
        <p className="text-gray-500 mb-8 text-lg">ನಿಮ್ಮ ಅಂಕಗಳು: <span className="font-bold text-indigo-600">{score} / {questions.length}</span></p>
        <button
          onClick={reset}
          className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 mx-auto"
        >
          <RefreshCcw className="w-5 h-5" />
          ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ
        </button>
      </motion.div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 flex justify-between items-center px-2">
        <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => { setMode('mcq'); reset(); }}
            className={cn("px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all", mode === 'mcq' ? "bg-white text-indigo-600 shadow-sm" : "text-gray-500")}
          >
            MCQ
          </button>
          <button 
            onClick={() => { setMode('speaking'); reset(); }}
            className={cn("px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all", mode === 'speaking' ? "bg-white text-indigo-600 shadow-sm" : "text-gray-500")}
          >
            Speaking
          </button>
        </div>
        <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">
          {currentQuestion + 1} / {questions.length}
        </div>
      </div>

      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
      >
        <div className="flex justify-center mb-4">
          <button 
            onClick={() => speak(q.question, "kn-IN")}
            className="p-3 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-all"
          >
            <Volume2 className="w-6 h-6" />
          </button>
        </div>
        <h3 className="text-4xl font-black text-center text-gray-800 mb-12">{q.question}</h3>

        {mode === 'mcq' ? (
          <div className="grid gap-4">
            {q.options.map((option, i) => (
              <button
                key={i}
                disabled={selectedAnswer !== null}
                onClick={() => handleAnswer(option)}
                className={cn(
                  "w-full p-5 rounded-2xl text-left font-bold text-lg border-2 transition-all flex justify-between items-center",
                  selectedAnswer === option 
                    ? (isCorrect ? "bg-green-50 border-green-500 text-green-700" : "bg-red-50 border-red-500 text-red-700")
                    : (selectedAnswer !== null && option === q.answer ? "bg-green-50 border-green-500 text-green-700" : "bg-white border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 text-gray-700")
                )}
              >
                {option}
                {selectedAnswer === option && (
                  isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />
                )}
                {selectedAnswer !== null && option === q.answer && selectedAnswer !== q.answer && (
                  <CheckCircle2 className="w-6 h-6" />
                )}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-8">
            <p className="text-gray-500 font-medium text-center">ಈ ಪದವನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಹೇಳಿ:</p>
            
            <div className="relative">
              <button
                onClick={handleSpeak}
                disabled={isListening || selectedAnswer !== null}
                className={cn(
                  "w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-lg",
                  isListening ? "bg-red-500 text-white animate-pulse" : "bg-indigo-600 text-white hover:bg-indigo-700",
                  selectedAnswer !== null && (isCorrect ? "bg-green-500" : "bg-red-500")
                )}
              >
                {selectedAnswer !== null ? (
                  isCorrect ? <CheckCircle2 className="w-10 h-10" /> : <XCircle className="w-10 h-10" />
                ) : (
                  <Mic className="w-10 h-10" />
                )}
              </button>
            </div>

            {spokenText && (
              <div className="text-center">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">ನೀವು ಹೇಳಿದ್ದು:</p>
                <p className={cn("text-xl font-bold", isCorrect ? "text-green-600" : "text-red-600")}>
                  "{spokenText}"
                </p>
                {!isCorrect && selectedAnswer !== null && (
                  <p className="text-sm text-gray-400 mt-2">ಸರಿಯಾದ ಉತ್ತರ: <span className="font-bold text-indigo-600">{q.answer}</span></p>
                )}
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
