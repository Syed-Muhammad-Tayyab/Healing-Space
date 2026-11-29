const express = require('express');
const router = express.Router();
// Check karein: kya ye functions authController mein exist karte hain?
const { registerUser, loginUser, getCounselors, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/counselors', getCounselors);
router.get('/me', protect, getMe);

module.exports = router;