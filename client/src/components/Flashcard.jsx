import { useState } from 'react';
import { Volume2, RotateCw, Lightbulb, Copy, Check } from 'lucide-react';

const Flashcard = ({ card, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = (e, text) => {
    e.stopPropagation();
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (e) => {
    e.stopPropagation();
    const textToCopy = `Q: ${card.question}\nA: ${card.answer}${card.explanation ? `\nNote: ${card.explanation}` : ''}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const difficultyColors = {
    easy: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-950/40 dark:border-emerald-800/50',
    medium: 'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950/40 dark:border-amber-800/50',
    hard: 'text-rose-700 bg-rose-50 border-rose-200 dark:text-rose-400 dark:bg-rose-950/40 dark:border-rose-800/50',
  };

  const difficulty = card.difficulty?.toLowerCase() || 'medium';
  const category = card.category || 'Core Concept';

  return (
    <div
      className="group perspective-1000 w-full h-76 cursor-pointer select-none"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative w-full h-full duration-500 transform-style-3d transition-all ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* FRONT SIDE (Question) */}
        <div className="absolute inset-0 w-full h-full rounded-2xl border transition-all duration-300 backface-hidden p-6 flex flex-col justify-between
          bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-teal-400
          dark:bg-[#0d1424] dark:border-slate-800/90 dark:hover:border-teal-500/50 dark:hover:shadow-teal-900/10 dark:hover:shadow-xl"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg border bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-500/10 dark:text-teal-300 dark:border-teal-500/25">
                {category}
              </span>
              <span className={`text-[10px] font-medium uppercase px-2 py-0.5 rounded-md border ${difficultyColors[difficulty] || difficultyColors.medium}`}>
                {difficulty}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={(e) => handleSpeak(e, card.question)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Listen to question"
              >
                <Volume2 className={`w-4 h-4 ${isSpeaking ? 'text-teal-500 animate-pulse' : ''}`} />
              </button>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Copy card"
              >
                {copied ? <Check className="w-4 h-4 text-teal-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Question Text */}
          <div className="my-auto py-2 overflow-y-auto max-h-40">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
              Question {typeof index === 'number' ? `#${index + 1}` : ''}
            </span>
            <p className="text-base sm:text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
              {card.question}
            </p>
          </div>

          {/* Bottom Flip Hint */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/60 text-xs text-slate-400 dark:text-slate-500">
            <span className="flex items-center gap-1.5">
              <RotateCw className="w-3 h-3 text-teal-500 transition-transform group-hover:rotate-45" />
              Click to reveal answer
            </span>
            <span className="text-[11px] text-teal-600 dark:text-teal-400 font-medium group-hover:translate-x-0.5 transition-transform">
              Flip ↷
            </span>
          </div>
        </div>

        {/* BACK SIDE (Answer & Takeaway) */}
        <div className="absolute inset-0 w-full h-full rounded-2xl border transition-all duration-300 backface-hidden rotate-y-180 p-6 flex flex-col justify-between
          bg-gradient-to-br from-teal-50/60 via-white to-teal-50/40 border-teal-300 shadow-sm
          dark:bg-gradient-to-br dark:from-[#081b22] dark:via-[#09151e] dark:to-[#090d16] dark:border-teal-500/40 dark:shadow-teal-950/40 dark:shadow-xl"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border bg-teal-600 text-white dark:bg-teal-500/20 dark:text-teal-300 dark:border-teal-500/40">
              Answer
            </span>

            <div className="flex items-center gap-1">
              <button
                onClick={(e) => handleSpeak(e, `${card.answer}. ${card.explanation || ''}`)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Listen to answer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Answer Text */}
          <div className="my-auto py-2 overflow-y-auto max-h-42 space-y-2">
            <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-teal-50 leading-relaxed">
              {card.answer}
            </p>

            {/* Explanation / Key Takeaway if available */}
            {card.explanation && (
              <div className="flex items-start gap-2 p-2.5 rounded-xl border bg-white/70 dark:bg-slate-900/60 border-teal-200 dark:border-teal-500/20 text-xs text-slate-600 dark:text-slate-300">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="leading-snug">
                  <strong className="text-teal-700 dark:text-teal-300 font-medium">Takeaway: </strong>
                  {card.explanation}
                </p>
              </div>
            )}
          </div>

          {/* Bottom Return Hint */}
          <div className="flex items-center justify-between pt-2 border-t border-teal-100 dark:border-teal-500/20 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <RotateCw className="w-3 h-3 text-teal-600 dark:text-teal-400" />
              Click to view question
            </span>
            <span className="text-[11px] text-teal-700 dark:text-teal-400 font-medium">
              Flip ↶
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;