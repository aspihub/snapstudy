import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { 
  ArrowLeft, 
  Clock, 
  Layers, 
  Trash2, 
  Play, 
  Grid3X3, 
  Search, 
  Plus, 
  Sparkles, 
  BookOpen, 
  AlertTriangle,
  X
} from 'lucide-react';
import Flashcard from '../components/Flashcard';
import StudySession from '../components/StudySession';
import { useToast } from '../context/ToastContext';

const Dashboard = () => {
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [deckViewMode, setDeckViewMode] = useState('grid'); // 'grid' | 'study'
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [deckToDelete, setDeckToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { showToast } = useToast();

  const fetchDecks = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/decks');
      setDecks(res.data);
    } catch (error) {
      console.error("Error fetching decks:", error);
      showToast("Unable to load decks from server.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDecks();
  }, []);

  const handleDeleteDeck = async () => {
    if (!deckToDelete) return;
    setDeleting(true);
    try {
      await axios.delete(`http://localhost:5000/api/decks/${deckToDelete._id}`);
      setDecks((prev) => prev.filter((d) => d._id !== deckToDelete._id));
      showToast(`Deck "${deckToDelete.topic}" deleted.`, "info");
      setDeckToDelete(null);
      if (selectedDeck?._id === deckToDelete._id) {
        setSelectedDeck(null);
      }
    } catch (error) {
      console.error("Delete error:", error);
      showToast("Failed to delete deck. Please try again.", "error");
    } finally {
      setDeleting(false);
    }
  };

  // Filter & Sort Decks
  const filteredDecks = useMemo(() => {
    return decks
      .filter((deck) => {
        const query = searchQuery.toLowerCase();
        const matchesTopic = deck.topic?.toLowerCase().includes(query);
        const matchesSummary = deck.summary?.toLowerCase().includes(query);
        return matchesTopic || matchesSummary;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
        if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
        if (sortBy === 'cards') return (b.flashcards?.length || 0) - (a.flashcards?.length || 0);
        return 0;
      });
  }, [decks, searchQuery, sortBy]);

  // Total card count
  const totalCards = useMemo(() => {
    return decks.reduce((acc, curr) => acc + (curr.flashcards?.length || 0), 0);
  }, [decks]);

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 max-w-6xl min-h-[calc(100vh-80px)]">
      {/* DELETE CONFIRMATION MODAL */}
      {deckToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-[#0d1424] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Delete this deck?
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              Are you sure you want to delete <strong className="text-slate-800 dark:text-slate-200">"{deckToDelete.topic}"</strong>? This will remove {deckToDelete.flashcards?.length} flashcards permanently.
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setDeckToDelete(null)}
                disabled={deleting}
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteDeck}
                disabled={deleting}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm shadow-lg shadow-rose-600/25 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>{deleting ? 'Deleting...' : 'Delete Deck'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DASHBOARD VIEW: OVERVIEW OR DECK DETAIL */}
      {!selectedDeck ? (
        <div className="animate-fade-in">
          {/* STATS BANNER */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="p-5 rounded-2xl border bg-white border-slate-200 shadow-sm dark:bg-[#0d1424] dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
                  Saved Decks
                </span>
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  {decks.length}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
                <Layers className="w-6 h-6" />
              </div>
            </div>

            <div className="p-5 rounded-2xl border bg-white border-slate-200 shadow-sm dark:bg-[#0d1424] dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
                  Total Flashcards
                </span>
                <span className="text-3xl font-extrabold text-teal-600 dark:text-teal-400">
                  {totalCards}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
                <BookOpen className="w-6 h-6" />
              </div>
            </div>

            <div className="p-5 rounded-2xl border bg-white border-slate-200 shadow-sm dark:bg-[#0d1424] dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
                  Active Learning
                </span>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mt-2">
                  <Sparkles className="w-4 h-4" /> Ready to Study
                </span>
              </div>
              <Link
                to="/"
                className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs shadow-md shadow-teal-600/20 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Deck</span>
              </Link>
            </div>
          </div>

          {/* SEARCH & FILTER BAR */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search decks by topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border text-sm transition-all
                  bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20
                  dark:bg-[#0d1424] dark:border-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-teal-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto text-xs font-medium">
              <span className="text-slate-400 dark:text-slate-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1424] text-slate-700 dark:text-slate-300 focus:outline-none focus:border-teal-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="cards">Most Cards</option>
              </select>
            </div>
          </div>

          {/* DECKS GRID */}
          {loading ? (
            <div className="py-20 text-center text-slate-400 dark:text-slate-500">
              <div className="w-10 h-10 rounded-full border-2 border-teal-500/20 border-t-teal-500 animate-spin mx-auto mb-3"></div>
              <p className="text-sm">Loading your study library...</p>
            </div>
          ) : filteredDecks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDecks.map((deck) => (
                <div
                  key={deck._id}
                  className="group relative bg-white dark:bg-[#0d1424] border border-slate-200 dark:border-slate-800/90 hover:border-teal-400 dark:hover:border-teal-500/50 p-6 rounded-3xl transition-all duration-300 hover:shadow-xl hover:shadow-teal-900/10 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-teal-500/10 dark:bg-teal-500/15 border border-teal-500/20 rounded-2xl text-teal-600 dark:text-teal-400 group-hover:scale-105 transition-transform">
                        <Layers className="w-5 h-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20 px-2.5 py-1 rounded-lg">
                          {deck.flashcards?.length || 0} Cards
                        </span>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeckToDelete(deck);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                          title="Delete deck"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Topic Title */}
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {deck.topic}
                    </h3>

                    {/* Summary snippet if present */}
                    {deck.summary && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                        {deck.summary}
                      </p>
                    )}
                  </div>

                  {/* Bottom Row & Action Buttons */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 mt-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{new Date(deck.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedDeck(deck);
                          setDeckViewMode('study');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs shadow-md shadow-teal-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
                        title="Start interactive study session"
                      >
                        <Play className="w-3 h-3" />
                        <span>Study</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedDeck(deck);
                          setDeckViewMode('grid');
                        }}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-teal-400 font-medium text-xs transition-colors"
                        title="View all cards"
                      >
                        <span>View</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* EMPTY STATE */
            <div className="text-center py-20 bg-white dark:bg-[#0d1424] rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 p-8">
              <div className="w-16 h-16 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {searchQuery ? 'No matching decks found' : 'Your Library is Empty'}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto text-sm mb-6">
                {searchQuery
                  ? `No decks matched "${searchQuery}". Try a different keyword.`
                  : 'Generate your first active-recall flashcard deck from your lecture notes in seconds!'}
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm shadow-lg shadow-teal-600/25 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Create New Flashcards</span>
              </Link>
            </div>
          )}
        </div>
      ) : (
        /* INDIVIDUAL DECK VIEW (STUDY OR GRID) */
        <div className="animate-fade-in pb-16">
          {/* Back & Controls Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <button
              onClick={() => setSelectedDeck(null)}
              className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 flex items-center gap-2 font-medium text-sm transition-colors cursor-pointer group"
            >
              <div className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1424] group-hover:border-teal-400 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <span>Back to Library</span>
            </button>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-100 dark:bg-slate-900/60">
                <button
                  onClick={() => setDeckViewMode('study')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    deckViewMode === 'study'
                      ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Study Mode</span>
                </button>
                <button
                  onClick={() => setDeckViewMode('grid')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    deckViewMode === 'grid'
                      ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Grid3X3 className="w-3.5 h-3.5" />
                  <span>Grid View</span>
                </button>
              </div>

              <button
                onClick={() => setDeckToDelete(selectedDeck)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1424] text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                title="Delete deck"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Deck Title Header */}
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
              {selectedDeck.topic}
            </h2>
            {selectedDeck.summary && (
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
                {selectedDeck.summary}
              </p>
            )}
            <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
              <span className="font-semibold text-teal-600 dark:text-teal-400">
                {selectedDeck.flashcards?.length} Flashcards
              </span>
              <span>•</span>
              <span>Created {new Date(selectedDeck.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Content Rendering: StudySession or Grid */}
          {deckViewMode === 'study' ? (
            <StudySession deck={selectedDeck} onExit={() => setDeckViewMode('grid')} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedDeck.flashcards?.map((card, index) => (
                <Flashcard key={index} card={card} index={index} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;