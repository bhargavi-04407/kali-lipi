import React, { useState, useEffect } from 'react';
import { dictionaryData, DictionaryEntry } from '../data/dictionary';
import { UI_TEXT } from '../constants';
import { Search, Volume2, BookOpen, Mic, Sparkles, Languages, Loader2 } from 'lucide-react';
import { speak, speakSegments, startListening } from '../lib/voice';
import { getSmartTranslation } from '../lib/gemini';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Dictionary() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<DictionaryEntry[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [voiceLang, setVoiceLang] = useState<'kn-IN' | 'hi-IN' | 'en-IN'>('kn-IN');
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [aiResult, setAiResult] = useState<DictionaryEntry | null>(null);

  const handleSearch = (val: string) => {
    setQuery(val);
    setAiResult(null);
    if (!val.trim()) {
      setResults([]);
      return;
    }
    
    const lowerVal = val.toLowerCase();
    const filtered = dictionaryData.filter(item => 
      item.kn.includes(val) || 
      item.en.toLowerCase().includes(lowerVal) ||
      item.hi.includes(val)
    );
    setResults(filtered);
  };

  const handleAISearh = async () => {
    if (!query.trim()) return;
    setIsLoadingAI(true);
    const result = await getSmartTranslation(query);
    setAiResult(result);
    setIsLoadingAI(false);
  };

  const handleVoiceSearch = () => {
    setIsListening(true);
    startListening(
      (text) => {
        handleSearch(text);
      },
      () => {
        setIsListening(false);
      },
      voiceLang
    );
  };

  return (
    <div className="space-y-6">
      <div className="relative flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder={UI_TEXT.kn.searchPlaceholder}
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-sm border border-gray-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all text-lg"
          />
        </div>
        <div className="flex flex-col gap-1">
          <button
            onClick={handleVoiceSearch}
            className={cn(
              "px-6 h-full rounded-2xl transition-all shadow-sm flex items-center justify-center",
              isListening ? "bg-red-500 text-white animate-pulse" : "bg-white text-gray-500 hover:bg-gray-50 border border-gray-100"
            )}
          >
            <Mic className="w-6 h-6" />
          </button>
          <button 
            onClick={() => {
              const langs: ('kn-IN' | 'hi-IN' | 'en-IN')[] = ['kn-IN', 'en-IN', 'hi-IN'];
              const nextIndex = (langs.indexOf(voiceLang) + 1) % langs.length;
              setVoiceLang(langs[nextIndex]);
            }}
            className="text-[10px] min-w-[50px] font-bold text-gray-400 hover:text-indigo-600 transition-colors uppercase text-center"
            title="Switch Language"
          >
            <div className="flex items-center gap-1 justify-center">
              <Languages className="w-3 h-3" />
              {voiceLang.split('-')[0]}
            </div>
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        <AnimatePresence mode="popLayout">
          {results.length > 0 && results.map((item, idx) => (
            <motion.div
              key={item.kn}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-indigo-600 mb-1">{item.kn}</h3>
                  <span className="text-xs font-semibold px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full">
                    {item.category}
                  </span>
                </div>
                <button 
                  onClick={() => speak(item.kn, "kn-IN")}
                  className="p-2 rounded-full bg-gray-50 text-gray-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="text-xs font-bold text-blue-600 uppercase mb-1">{UI_TEXT.kn.english}</div>
                  <div className="text-lg font-semibold text-blue-900 flex items-center justify-between">
                    {item.en}
                    <button onClick={() => speak(item.en, "en-IN")} className="text-blue-400 hover:text-blue-600">
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
                  <div className="text-xs font-bold text-orange-600 uppercase mb-1">{UI_TEXT.kn.hindi}</div>
                  <div className="text-lg font-semibold text-orange-900 flex items-center justify-between">
                    {item.hi}
                    <button onClick={() => speak(item.hi, "hi-IN")} className="text-orange-400 hover:text-orange-600">
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {item.examples.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-gray-400 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    {UI_TEXT.kn.examples}
                  </h4>
                  {item.examples.map((ex, i) => (
                    <div key={i} className="pl-4 border-l-2 border-indigo-100 space-y-1 relative group/ex">
                      <p className="text-gray-800 font-medium">{ex.kn}</p>
                      <p className="text-sm text-blue-600 italic">{ex.en}</p>
                      <p className="text-sm text-orange-600">{ex.hi}</p>
                      <button 
                        onClick={() => speakSegments(`${ex.kn}. ${ex.en}. ${ex.hi}`)}
                        className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-indigo-300 hover:text-indigo-600 opacity-0 group-hover/ex:opacity-100 transition-opacity"
                        title="Play All"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}

          {aiResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-indigo-50/50 p-6 rounded-2xl shadow-sm border border-indigo-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <Sparkles className="w-20 h-20 text-indigo-600" />
              </div>

              <div className="flex justify-between items-start mb-4 relative">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-2xl font-bold text-indigo-600">{aiResult.kn}</h3>
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 bg-white text-indigo-600 rounded-full border border-indigo-100">
                    {aiResult.category} (AI Result)
                  </span>
                </div>
                <button 
                  onClick={() => speak(aiResult.kn, "kn-IN")}
                  className="p-2 rounded-full bg-white text-gray-400 hover:text-indigo-600 shadow-sm transition-all"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 relative">
                <div className="p-4 bg-white rounded-xl shadow-sm border border-indigo-50">
                  <div className="text-xs font-bold text-blue-600 uppercase mb-1">English</div>
                  <div className="text-lg font-semibold text-blue-900 flex items-center justify-between">
                    {aiResult.en}
                    <button onClick={() => speak(aiResult.en, "en-IN")} className="text-blue-400 hover:text-blue-600">
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-xl shadow-sm border border-indigo-50">
                  <div className="text-xs font-bold text-orange-600 uppercase mb-1">Hindi</div>
                  <div className="text-lg font-semibold text-orange-900 flex items-center justify-between">
                    {aiResult.hi}
                    <button onClick={() => speak(aiResult.hi, "hi-IN")} className="text-orange-400 hover:text-orange-600">
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {aiResult.examples.length > 0 && (
                <div className="space-y-3 relative">
                  <h4 className="text-sm font-bold text-gray-400 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Examples
                  </h4>
                  {aiResult.examples.map((ex, i) => (
                    <div key={i} className="pl-4 border-l-2 border-indigo-200 space-y-1 relative group/ex">
                      <p className="text-gray-800 font-medium">{ex.kn}</p>
                      <p className="text-sm text-blue-600 italic">{ex.en}</p>
                      <p className="text-sm text-orange-600">{ex.hi}</p>
                      <button 
                        onClick={() => speakSegments(`${ex.kn}. ${ex.en}. ${ex.hi}`)}
                        className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-indigo-300 hover:text-indigo-600 transition-opacity"
                        title="Play All"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {query && results.length === 0 && !aiResult && !isLoadingAI && (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
            <p className="text-gray-400 mb-4">No results found in local dictionary.</p>
            <button
              onClick={handleAISearh}
              className="flex items-center gap-2 mx-auto px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all shadow-md active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              Ask AI Tutor
            </button>
          </div>
        )}

        {isLoadingAI && (
          <div className="text-center py-12">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto mb-2" />
            <p className="text-indigo-600 font-medium italic animate-pulse">Gemini is searching...</p>
          </div>
        )}

        {!query && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-indigo-300" />
            </div>
            <p className="text-gray-500 font-medium">Type any word in Kannada or English</p>
          </div>
        )}
      </div>
    </div>
  );
}
