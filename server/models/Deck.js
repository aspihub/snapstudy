const mongoose = require('mongoose');

const deckSchema = mongoose.Schema({
  topic: {
    type: String,
    required: true,
  },
  flashcards: [
    {
      question: String,
      answer: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Deck', deckSchema);