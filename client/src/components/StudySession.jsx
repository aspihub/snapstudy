import { useState, useEffect, useCallback } from 'react';
import { 
  RotateCw, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Trophy, 
  Sparkles, 
  Lightbulb,
  X
} from 'lucide-react';

const StudySession = ({ deck, onExit }) => {
  const cards = deck?.flashcards || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [results, setResults] = useState({}); // { [index]: 'mastered' | 'review' }
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [activeCards, setActiveCards] = useState(cards);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentCard = activeCards[currentIndex];
  const progressPercent = activeCards.length > 0 ? Math.round(((currentIndex + 1) / activeCards.length) * 100) : 0;

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex < activeCards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setIsFlipped(false);
    } else {
      setSessionCompleted(true);
    }
  }, [currentIndex, activeCards.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setIsFlipped(false);
    }
  }, [currentIndex]);

  const handleMark = useCallback((status) => {
    setResults((prev) => ({ ...prev, [currentIndex]: status }));
    handleNext();
  }, [currentIndex, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (sessionCompleted) return;

      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === '1') {
        e.preventDefault();
        handleMark('review');
      } else if (e.key === '2') {
        e.preventDefault();
        handleMark('mastered');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleFlip, handleNext, handlePrev, handleMark, sessionCompleted]);

  const handleSpeak = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const restartAll = () => {
    setActiveCards(cards);
    setCurrentIndex(0);
    setIsFlipped(false);
    setResults({});
    setSessionCompleted(false);
  };

  const reviewMissed = () => {
    const missed = activeCards.filter((_, idx) => results[idx] === 'review');
    if (missed.length > 0) {
      setActiveCards(missed);
      setCurrentIndex(0);
      setIsFlipped(false);
      setResults({});
      setSessionCompleted(false);
    }
  };

  const masteredCount = Object.values(results).filter((v) => v === 'mastered').length;
  const reviewCount = Object.values(results).filter((v) => v === 'review').length;
  const masteryPercentage = activeCards.length > 0 ? Math.round((masteredCount / activeCards.length) * 100) : 0;

  if (activeCards.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500">
        <p>No cards available to study.</p>
        <button onClick={onExit} className="mt-4 px-4 py-2 bg-teal-600 text-white rounded-lg">
          Back
        </button>
      </div>
    );
  }

  // SESSION COMPLETED SUMMARY SCREEN
  if (sessionCompleted) {
    return (
      <div className="max-w-2xl mx-auto py-10 px-4 animate-fade-in">
        <div className="bg-white dark:bg-[#0d1424] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-xl text-center relative overflow-hidden">
          {/* Glowing teal ambient */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-32 bg-teal-500/10 blur-3xl rounded-full pointer-events-none"></div>

          <div className="w-16 h-16 rounded-2xl bg-teal-500/10 dark:bg-teal-500/20 border border-teal-500/30 flex items-center justify-center mx-auto mb-6 text-teal-600 dark:text-teal-400">
            <Trophy className="w-8 h-8" />
          </div>

          <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300 border border-teal-200 dark:border-teal-500/20">
            Session Completed
          </span>

          <h2 className="text-3xl font-bold mt-3 mb-2 text-slate-900 dark:text-white">
            {masteryPercentage >= 80 ? 'Mastery Achieved!' : 'Great Practice Session!'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto text-sm">
            {deck?.topic} • You reviewed {activeCards.length} cards with active recall.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
              <span className="text-2xl sm:text-3xl font-bold text-teal-600 dark:text-teal-400">
                {masteryPercentage}%
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Mastery Rate</p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40">
              <span className="text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                {masteredCount}
              </span>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1 font-medium">Mastered</p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40">
              <span className="text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400">
                {reviewCount}
              </span>
              <p className="text-xs text-amber-700 dark:text-amber-300 mt-1 font-medium">Needs Review</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {reviewCount > 0 && (
              <button
                onClick={reviewMissed}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-amber-300 dark:border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-semibold transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Review {reviewCount} Missed Cards
              </button>
            )}

            <button
              onClick={restartAll}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold transition-all flex items-center justify-center gap-2"
            >
              <RotateCw className="w-4 h-4" />
              Restart Full Deck
            </button>

            <button
              onClick={onExit}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold shadow-lg shadow-teal-600/20 transition-all flex items-center justify-center gap-2"
            >
              Return to Library
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-6 px-4 animate-fade-in select-none">
      {/* Top Header & Progress */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onExit}
          className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
          <span>Exit Focus Mode</span>
        </button>

        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          Card {currentIndex + 1} of {activeCards.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 mb-8 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-300 ease-out rounded-full"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      {/* Main Flashcard Container */}
      <div
        className="perspective-1000 w-full min-h-[22rem] h-96 cursor-pointer mb-6"
        onClick={handleFlip}
      >
        <div
          className={`relative w-full h-full duration-500 transform-style-3d transition-all ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT (Question) */}
          <div className="absolute inset-0 w-full h-full rounded-3xl border transition-all duration-300 backface-hidden p-8 sm:p-10 flex flex-col justify-between
            bg-white border-slate-200 shadow-xl
            dark:bg-[#0d1424] dark:border-slate-800 dark:shadow-2xl dark:shadow-teal-950/20"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-lg border bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-500/10 dark:text-teal-300 dark:border-teal-500/30">
                {currentCard.category || 'Core Concept'}
              </span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSpeak(currentCard.question);
                }}
                className="p-2 rounded-xl text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Listen to question"
              >
                <Volume2 className={`w-5 h-5 ${isSpeaking ? 'text-teal-500 animate-pulse' : ''}`} />
              </button>
            </div>

            <div className="my-auto py-4 overflow-y-auto max-h-52">
              <span className="block text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-2">
                Active Recall Prompt
              </span>
              <p className="text-xl sm:text-2xl font-bold leading-snug text-slate-900 dark:text-white">
                {currentCard.question}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-400 dark:text-slate-500">
              <span className="flex items-center gap-1.5">
                <RotateCw className="w-3.5 h-3.5 text-teal-500" />
                Press Spacebar or Click to flip
              </span>
              <span className="text-teal-600 dark:text-teal-400 font-medium">Reveal Answer ↷</span>
            </div>
          </div>

          {/* BACK (Answer) */}
          <div className="absolute inset-0 w-full h-full rounded-3xl border transition-all duration-300 backface-hidden rotate-y-180 p-8 sm:p-10 flex flex-col justify-between
            bg-gradient-to-br from-teal-50/70 via-white to-teal-50/40 border-teal-300 shadow-xl
            dark:bg-gradient-to-br dark:from-[#091a22] dark:via-[#0b1722] dark:to-[#090d16] dark:border-teal-500/40 dark:shadow-2xl dark:shadow-teal-950/30"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-lg border bg-teal-600 text-white dark:bg-teal-500/20 dark:text-teal-300 dark:border-teal-500/40">
                Answer
              </span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSpeak(`${currentCard.answer}. ${currentCard.explanation || ''}`);
                }}
                className="p-2 rounded-xl text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Listen to answer"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <div className="my-auto py-3 overflow-y-auto max-h-52 space-y-3">
              <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-teal-50 leading-relaxed">
                {currentCard.answer}
              </p>

              {currentCard.explanation && (
                <div className="flex items-start gap-2.5 p-3 rounded-2xl border bg-white/80 dark:bg-slate-900/70 border-teal-200 dark:border-teal-500/25 text-xs text-slate-700 dark:text-slate-300">
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="leading-snug">
                    <strong className="text-teal-700 dark:text-teal-300 font-semibold">Takeaway: </strong>
                    {currentCard.explanation}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-teal-100 dark:border-teal-500/20 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <RotateCw className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                Press Spacebar to flip back
              </span>
              <span className="text-teal-700 dark:text-teal-400 font-medium">Flip ↶</span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons & Feedback */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Navigation Arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1424] text-slate-700 dark:text-slate-300 hover:border-teal-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            title="Previous card (Left Arrow)"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleFlip}
            className="px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1424] text-slate-800 dark:text-slate-200 font-medium hover:border-teal-400 transition-all flex items-center gap-2"
          >
            <RotateCw className="w-4 h-4 text-teal-500" />
            <span>Flip</span>
          </button>

          <button
            onClick={handleNext}
            className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1424] text-slate-700 dark:text-slate-300 hover:border-teal-400 transition-all"
            title="Next card (Right Arrow)"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Rating Buttons */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => handleMark('review')}
            className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-semibold transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <XCircle className="w-5 h-5 text-amber-500" />
            <span>Study Again <kbd className="hidden sm:inline-block text-[10px] px-1 py-0.5 rounded bg-amber-200/50 dark:bg-amber-900/60 font-mono">[1]</kbd></span>
          </button>

          <button
            onClick={() => handleMark('mastered')}
            className="flex-1 sm:flex-initial px-6 py-3 rounded-2xl border border-teal-500 bg-teal-600 hover:bg-teal-500 text-white font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-600/25"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Got It <kbd className="hidden sm:inline-block text-[10px] px-1 py-0.5 rounded bg-teal-700 font-mono">[2]</kbd></span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudySession;
