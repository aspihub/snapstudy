import { useEffect, useState } from 'react';
import axios from 'axios';
import { ArrowLeft, Clock, Layers } from 'lucide-react';
import Flashcard from '../components/Flashcard';

const Dashboard = () => {
  const [decks, setDecks] = useState([]);
  const [selectedDeck, setSelectedDeck] = useState(null);

  useEffect(() => {
    const fetchDecks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/decks');
        setDecks(res.data);
      } catch (error) {
        console.error("Error fetching decks:", error);
      }
    };
    fetchDecks();
  }, []);

  return (
    <div className="container mx-auto p-6 max-w-6xl min-h-screen">
      
      {!selectedDeck ? (
        <div className="animate-fade-in">
          <h2 className="text-3xl font-bold mb-2 text-black">Your Library</h2>
          <p className="text-slate-500 mb-8">Select a deck to start studying</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {decks.map((deck) => (
              <div 
                key={deck._id} 
                className="group bg-slate-900 border border-slate-800 hover:border-blue-500/50 p-6 rounded-2xl cursor-pointer transition-all hover:shadow-2xl hover:shadow-blue-900/20 hover:-translate-y-1"
                onClick={() => setSelectedDeck(deck)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-colors">
                    <Layers className="w-6 h-6 text-blue-400" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 bg-slate-950 px-2 py-1 rounded">
                    {deck.flashcards.length} Cards
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-100 mb-2 truncate group-hover:text-blue-400 transition-colors">{deck.topic}</h3>
                
                <div className="flex items-center gap-2 text-slate-500 text-sm mt-4">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(deck.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>

          {decks.length === 0 && (
            <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-dashed border-slate-800">
              <p className="text-slate-500">No decks found. Go generate one!</p>
            </div>
          )}
        </div>
      ) : (
        <div className="animate-fade-in pb-20">
          <button 
            onClick={() => setSelectedDeck(null)}
            className="mb-8 text-slate-300 hover:text-black flex items-center gap-2 group transition-colors"
          >
            <div className="p-2 bg-slate-800 rounded-full group-hover:bg-slate-700">
              <ArrowLeft className="w-4 h-4" />
            </div>
            Back to Library
          </button>
          
          <div className="flex items-end gap-4 mb-8">
            <h2 className="text-4xl font-bold text-black">{selectedDeck.topic}</h2>
            <span className="text-slate-500 mb-2 text-lg">({selectedDeck.flashcards.length} Cards)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {selectedDeck.flashcards.map((card, index) => (
              <Flashcard key={index} card={card} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default Dashboard;