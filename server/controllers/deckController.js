const mongoose = require('mongoose');
const Deck = require('../models/Deck');

// Save a new Deck
const saveDeck = async (req, res) => {
  const { topic, summary, flashcards } = req.body;

  if (!topic || !flashcards || !Array.isArray(flashcards) || flashcards.length === 0) {
    return res.status(400).json({ message: "Topic and flashcards are required" });
  }

  try {
    const newDeck = await Deck.create({
      topic,
      summary: summary || '',
      flashcards,
    });
    res.status(201).json(newDeck);
  } catch (error) {
    console.error("Save Deck Error:", error);
    res.status(500).json({ message: "Failed to save deck", error: error.message });
  }
};

// Get all Decks
const getDecks = async (req, res) => {
  try {
    const decks = await Deck.find().sort({ createdAt: -1 });
    res.json(decks);
  } catch (error) {
    console.error("Get Decks Error:", error);
    res.status(500).json({ message: "Failed to fetch decks", error: error.message });
  }
};

// Get single deck by ID
const getDeckById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid deck ID" });
  }

  try {
    const deck = await Deck.findById(id);
    if (!deck) {
      return res.status(404).json({ message: "Deck not found" });
    }
    res.json(deck);
  } catch (error) {
    console.error("Get Deck By ID Error:", error);
    res.status(500).json({ message: "Failed to fetch deck", error: error.message });
  }
};

// Delete a deck by ID
const deleteDeck = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid deck ID" });
  }

  try {
    const deletedDeck = await Deck.findByIdAndDelete(id);
    if (!deletedDeck) {
      return res.status(404).json({ message: "Deck not found" });
    }
    res.json({ message: "Deck deleted successfully", id });
  } catch (error) {
    console.error("Delete Deck Error:", error);
    res.status(500).json({ message: "Failed to delete deck", error: error.message });
  }
};

module.exports = { saveDeck, getDecks, getDeckById, deleteDeck };