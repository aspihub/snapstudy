const express = require('express');
const { saveDeck, getDecks } = require('../controllers/deckController');
const router = express.Router();

router.post('/', saveDeck);
router.get('/', getDecks);

module.exports = router;