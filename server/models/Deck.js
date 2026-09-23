const mongoose = require('mongoose');

const deckSchema = mongoose.Schema({
  topic: {
    type: String,
    required: true,
  },
  summary: {
    type: String,
    default: '',
  },
  flashcards: [
    {
      question: {
        type: String,
        required: true,
      },
      answer: {
        type: String,
        required: true,
      },
      explanation: {
        type: String,
        default: '',
      },
      category: {
        type: String,
        default: 'Core Concept',
      },
      difficulty: {
        type: String,
        default: 'medium',
      },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Deck', deckSchema);