const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getMessages, postMessage } = require('../controllers/messageController');

router.get('/:matchId', auth, getMessages);
router.post('/:matchId', auth, postMessage);

module.exports = router;
