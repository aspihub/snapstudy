const express = require('express');
const { saveDeck, getDecks, getDeckById, deleteDeck } = require('../controllers/deckController');

const router = express.Router();

router.post('/', saveDeck);
router.get('/', getDecks);
router.get('/:id', getDeckById);
router.delete('/:id', deleteDeck);

module.exports = router;