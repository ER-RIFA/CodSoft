const express = require('express');
const router = express.Router();

// This line is now corrected to point to the file
const { register, login } = require('../controllers/auth.controller.js');

// @route   POST /api/auth/register
router.post('/register', register);

// @route   POST /api/auth/login
router.post('/login', login);

module.exports = router;