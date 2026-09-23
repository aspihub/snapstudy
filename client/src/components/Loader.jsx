import { useState, useEffect } from 'react';
import { Sparkles, Brain } from 'lucide-react';

const MESSAGES = [
  "Analyzing context and extracting core concepts...",
  "Synthesizing high-yield active-recall questions...",
  "Formulating concise, grounded answers...",
  "Structuring memory anchors and explanations...",
  "Finalizing your flashcard deck...",
];

const Loader = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 animate-fade-in">
      <div className="relative flex items-center justify-center mb-6">
        {/* Glowing pulse aura */}
        <div className="absolute w-20 h-20 rounded-full bg-teal-500/20 blur-xl animate-pulse"></div>
        
        {/* Outer spinner ring */}
        <div className="w-16 h-16 rounded-full border-2 border-teal-500/20 border-t-teal-500 border-r-teal-400 animate-spin"></div>
        
        {/* Center icon */}
        <div className="absolute flex items-center justify-center w-10 h-10 rounded-full bg-teal-500/10 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400">
          <Brain className="w-5 h-5 animate-pulse" />
        </div>
      </div>

      <div className="text-center max-w-sm">
        <h4 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-1 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-teal-500" />
          Gemini AI is generating
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 min-h-[1.25rem] transition-all duration-300">
          {MESSAGES[msgIndex]}
        </p>
      </div>
    </div>
  );
};

export default Loader;