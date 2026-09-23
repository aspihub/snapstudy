import { useState } from 'react';
import axios from 'axios';
import { 
  Sparkles, 
  BookOpen, 
  Bookmark, 
  RotateCcw, 
  ClipboardPaste, 
  Trash2, 
  Shuffle, 
  Play, 
  Grid3X3, 
  SlidersHorizontal,
  ChevronRight,
  Save,
  Check
} from 'lucide-react';
import Flashcard from '../components/Flashcard';
import Loader from '../components/Loader';
import StudySession from '../components/StudySession';
import { useToast } from '../context/ToastContext';

const SAMPLE_NOTES = [
  {
    title: "⚡ Photosynthesis & Light Reactions",
    topic: "Photosynthesis & Energy Conversion",
    text: "Photosynthesis is the biological process by which autotrophic organisms convert solar energy into chemical energy stored in glucose. In eukaryotes, it takes place in chloroplasts. The light-dependent reactions occur in the thylakoid membranes, where chlorophyll absorbs photons, exciting electrons that travel through an electron transport chain. This process splits water molecules (photolysis), releasing oxygen as a byproduct while synthesizing ATP and NADPH. The subsequent light-independent Calvin cycle takes place in the stroma, utilizing ATP and NADPH to fix atmospheric carbon dioxide into 3-carbon sugar precursors.",
  },
  {
    title: "💻 React Virtual DOM & Reconciliation",
    topic: "React Virtual DOM & Fiber",
    text: "React utilizes a Virtual DOM (VDOM), an in-memory lightweight representation of the real DOM tree. When a component's state or props change, React constructs a new virtual DOM tree and compares it with the previous snapshot using a diffing algorithm called reconciliation. Rather than mutating the real browser DOM on every state update—which is computationally expensive—React computes the minimal set of required mutations and batches updates. In modern React, the Fiber reconciliation engine allows incremental rendering, splitting rendering work into manageable chunks and prioritizing urgent user interactions like typing over background data updates.",
  },
  {
    title: "🏛️ French Revolution Causes",
    topic: "Causes of the French Revolution",
    text: "The French Revolution of 1789 was precipitated by a confluence of fiscal catastrophe, social inequality, and Enlightenment philosophy. The Ancien Régime was divided into Three Estates: the First Estate (Clergy) and Second Estate (Nobility) held immense land wealth and tax exemptions, while the Third Estate (Peasants and Bourgeoisie, comprising 98% of the populace) bore the crushing burden of taxation. Severe national debt accrued from wars, including funding the American Revolution, coupled with disastrous crop failures in 1788-1789 leading to soaring bread prices, spurred widespread unrest. Enlightenment ideals from Rousseau, Voltaire, and Montesquieu advocated for popular sovereignty and constitutional limits, culminating in the storming of the Bastille on July 14, 1789.",
  },
  {
    title: "🧠 Neural Networks & Backprop",
    topic: "Neural Networks & Backpropagation",
    text: "Artificial Neural Networks (ANNs) are computational models inspired by biological neural circuits. A standard feedforward network consists of an input layer, one or more hidden layers, and an output layer. Each connection has an associated weight and bias. Inputs are linearly combined and passed through non-linear activation functions (such as ReLU or Sigmoid) to enable the network to learn complex non-linear patterns. Training is achieved via backpropagation, which computes the gradient of a loss function with respect to each weight using the calculus chain rule. An optimization algorithm, such as Stochastic Gradient Descent (SGD) or Adam, iteratively updates the weights in the opposite direction of the gradient to minimize prediction error.",
  }
];

const Home = () => {
  const [text, setText] = useState('');
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [topic, setTopic] = useState('');
  const [summary, setSummary] = useState('');
  const [cardCount, setCardCount] = useState(6);
  const [studyFocus, setStudyFocus] = useState('Comprehensive');
  const [difficulty, setDifficulty] = useState('balanced');
  const [isStudyMode, setIsStudyMode] = useState(false);
  const [savingDeck, setSavingDeck] = useState(false);
  const { showToast } = useToast();

  const handleGenerate = async () => {
    if (!text.trim() || text.trim().length < 15) {
      return showToast("Please paste at least 15 characters of notes or study text.", "warning");
    }

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/ai/generate', {
        text: text.trim(),
        cardCount,
        studyFocus,
        difficulty,
      });

      setFlashcards(res.data.flashcards || []);
      setTopic(res.data.suggestedTopic || 'New Study Deck');
      setSummary(res.data.summary || '');
      setIsStudyMode(false);
      showToast(`Generated ${res.data.flashcards.length} high-yield flashcards!`, "success");
    } catch (error) {
      console.error("Generate error:", error);
      const msg = error.response?.data?.message || "Failed to generate cards. Please check server connection.";
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDeck = async () => {
    if (!topic.trim() || flashcards.length === 0) {
      return showToast("Please ensure deck has a topic name and flashcards.", "warning");
    }

    setSavingDeck(true);
    try {
      await axios.post('http://localhost:5000/api/decks', {
        topic: topic.trim(),
        summary,
        flashcards,
      });
      showToast(`Deck "${topic}" saved to your Library!`, "success");
    } catch (error) {
      console.error("Save error:", error);
      showToast("Failed to save deck. Ensure server is connected.", "error");
    } finally {
      setSavingDeck(false);
    }
  };

  const handlePasteClipboard = async () => {
    try {
      const clipText = await navigator.clipboard.readText();
      if (clipText) {
        setText(clipText);
        showToast("Pasted from clipboard!", "info");
      }
    } catch (err) {
      showToast("Unable to access clipboard. Please paste manually.", "warning");
    }
  };

  const handleShuffle = () => {
    if (flashcards.length <= 1) return;
    const shuffled = [...flashcards].sort(() => Math.random() - 0.5);
    setFlashcards(shuffled);
    showToast("Cards shuffled for randomized active recall!", "info");
  };

  const handleApplySample = (sample) => {
    setText(sample.text);
    setTopic(sample.topic);
    showToast(`Loaded "${sample.title}" notes`, "info");
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 max-w-5xl">
      {/* HERO SECTION */}
      <div className="text-center mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-500/10 dark:text-teal-300 dark:border-teal-500/20 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-teal-500" />
          Active Recall AI Engine
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
          Turn Any Notes Into{' '}
          <span className="bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-500 bg-clip-text text-transparent">
            High-Yield Flashcards
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Paste lecture notes, articles, or transcripts. Gemini AI extracts core concepts, definitions, and mechanisms into interactive study cards.
        </p>
      </div>

      {/* SAMPLE PROMPTS BAR */}
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-teal-500" />
          Try with sample notes in 1-click:
        </p>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_NOTES.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => handleApplySample(sample)}
              className="text-xs font-medium px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1424] text-slate-700 dark:text-slate-300 hover:border-teal-400 hover:text-teal-600 dark:hover:text-teal-400 dark:hover:border-teal-500/40 shadow-sm transition-all"
            >
              {sample.title}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN GENERATOR CARD */}
      <div className="bg-white dark:bg-[#0d1424] border border-slate-200 dark:border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-xl mb-10 transition-colors">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <span>Your Study Material / Notes</span>
          </label>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 dark:text-slate-500">
              {text.length} characters
            </span>
            <button
              onClick={handlePasteClipboard}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              title="Paste from clipboard"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>Paste</span>
            </button>
            {text && (
              <button
                onClick={() => setText('')}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-400 hover:text-rose-500 transition-colors"
                title="Clear text"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        <textarea
          className="w-full p-4 text-sm sm:text-base border rounded-2xl focus:outline-none transition-all resize-y min-h-[160px] h-44 leading-relaxed
            bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500
            dark:bg-[#090e18] dark:border-slate-800 dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-teal-500 dark:focus:ring-teal-500/20"
          placeholder="Paste lecture notes, study guide chapters, medical terms, or code concepts here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        {/* CUSTOMIZATION CONTROLS */}
        <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            {/* Card count selector */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Card Count:</span>
              <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-50 dark:bg-slate-900/60">
                {[4, 6, 8, 12].map((num) => (
                  <button
                    key={num}
                    onClick={() => setCardCount(num)}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                      cardCount === num
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Study focus selector */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Focus:</span>
              <select
                value={studyFocus}
                onChange={(e) => setStudyFocus(e.target.value)}
                className="px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:border-teal-500"
              >
                <option value="Comprehensive">Comprehensive</option>
                <option value="Core Concepts">Core Concepts</option>
                <option value="Definitions & Terms">Definitions</option>
                <option value="Exam Prep">Exam Prep</option>
              </select>
            </div>
          </div>

          {/* GENERATE BUTTON */}
          <button
            onClick={handleGenerate}
            disabled={loading || !text.trim()}
            className="w-full sm:w-auto px-7 py-3 rounded-2xl font-semibold text-white shadow-lg shadow-teal-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer
              bg-teal-600 hover:bg-teal-500 active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          >
            <Sparkles className="w-4 h-4" />
            <span>{loading ? 'Synthesizing Cards...' : 'Generate Flashcards'}</span>
          </button>
        </div>
      </div>

      {/* LOADER */}
      {loading && <Loader />}

      {/* FLASHCARD RESULTS SECTION */}
      {flashcards.length > 0 && !loading && (
        <div className="animate-fade-in pb-16">
          {/* DECK HEADER & TOOLBAR */}
          <div className="bg-white dark:bg-[#0d1424] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-lg mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-1 block">
                  Deck Topic Name
                </label>
                <input
                  type="text"
                  placeholder="Enter deck topic name..."
                  className="w-full text-xl sm:text-2xl font-bold bg-transparent border-b border-dashed border-slate-300 dark:border-slate-700 pb-1 text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
                {summary && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    {summary}
                  </p>
                )}
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap items-center gap-2.5">
                {/* View Switcher */}
                <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-100 dark:bg-slate-900/60">
                  <button
                    onClick={() => setIsStudyMode(false)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      !isStudyMode
                        ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Grid3X3 className="w-3.5 h-3.5" />
                    <span>Grid View</span>
                  </button>
                  <button
                    onClick={() => setIsStudyMode(true)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      isStudyMode
                        ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Study Session</span>
                  </button>
                </div>

                <button
                  onClick={handleShuffle}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-400 transition-colors"
                  title="Shuffle cards"
                >
                  <Shuffle className="w-4 h-4" />
                </button>

                <button
                  onClick={handleSaveDeck}
                  disabled={savingDeck}
                  className="px-4 py-2 rounded-xl font-semibold text-xs text-white bg-teal-600 hover:bg-teal-500 active:scale-95 shadow-md shadow-teal-600/20 transition-all flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingDeck ? 'Saving...' : 'Save Deck'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* VIEW DISPLAY: STUDY SESSION VS GRID VIEW */}
          {isStudyMode ? (
            <StudySession
              deck={{ topic, summary, flashcards }}
              onExit={() => setIsStudyMode(false)}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {flashcards.map((card, index) => (
                <Flashcard key={index} card={card} index={index} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;