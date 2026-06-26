import { useState } from 'react';
import axios from 'axios';
import Flashcard from '../components/Flashcard';
import Loader from '../components/Loader';

const Home = () => {
  const [text, setText] = useState('');
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [topic, setTopic] = useState('');

  const handleGenerate = async () => {
    if (!text) return alert("Please enter some text!");
    setLoading(true);
    try {
      // Use local IP or localhost depending on setup
      const res = await axios.post('http://localhost:5000/api/ai/generate', { text });
      setFlashcards(res.data.flashcards);
    } catch (error) {
      console.error(error);
      alert("Error generating cards");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDeck = async () => {
    if (!topic || flashcards.length === 0) return alert("Enter a topic and generate cards first.");
    try {
      await axios.post('http://localhost:5000/api/decks', { topic, flashcards });
      alert("Deck saved successfully!");
      setFlashcards([]);
      setText('');
      setTopic('');
    } catch (error) {
      console.error(error);
      alert("Failed to save deck");
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Generate New Deck</h2>
        <textarea
          className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-40"
          placeholder="Paste your lecture notes or paragraph here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>
        
        <div className="mt-4 flex gap-4">
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Generate Flashcards'}
          </button>
        </div>
      </div>

      {loading && <Loader />}

      {flashcards.length > 0 && (
        <div className="animate-fade-in">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">Preview</h3>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Name this deck (e.g. History Unit 1)" 
                className="border p-2 rounded-lg"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
              <button 
                onClick={handleSaveDeck}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Save Deck
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flashcards.map((card, index) => (
              <Flashcard key={index} card={card} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default Home;