const express = require('express');
const loginLimiter = require('../middleware/loginLimiter');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginLimiter, loginUser);

module.exports = router;
