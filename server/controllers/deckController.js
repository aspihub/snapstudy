const Deck = require('../models/Deck');

// Save a new Deck
const saveDeck = async (req, res) => {
  const { topic, flashcards } = req.body;
  try {
    const newDeck = await Deck.create({ topic, flashcards });
    res.status(201).json(newDeck);
  } catch (error) {
    res.status(500).json({ message: "Failed to save deck" });
  }
};

// Get all Decks
const getDecks = async (req, res) => {
  try {
    const decks = await Deck.find().sort({ createdAt: -1 });
    res.json(decks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch decks" });
  }
};

module.exports = { saveDeck, getDecks };