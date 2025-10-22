const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const upload = multer({dest:'./backend/uploads/'});
const { getMe, updateMe, discover, likeUser, dislikeUser } = require('../controllers/userController');

router.get('/me', auth, getMe);
router.put('/me', auth, upload.single('avatar'), updateMe);
router.get('/discover', auth, discover);
router.post('/like/:id', auth, likeUser);
router.post('/dislike/:id', auth, dislikeUser);

module.exports = router;
