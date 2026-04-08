const express = require('express');
const router = express.Router();
const {
  register,
  login,
  refreshToken,
  getMe,
  logout,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public
router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);

// Private
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

module.exports = router;
