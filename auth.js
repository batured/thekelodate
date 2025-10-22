const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({dest:'./backend/uploads/'});
const { signup, login } = require('../controllers/authController');

router.post('/signup', upload.single('avatar'), signup);
router.post('/login', login);

module.exports = router;
