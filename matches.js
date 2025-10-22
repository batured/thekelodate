const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { listMatches } = require('../controllers/matchController');

router.get('/', auth, listMatches);

module.exports = router;
