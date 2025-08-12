const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware.js');
const { applyToJob } = require('../controllers/application.controller.js');

router.post('/:jobId', authMiddleware, applyToJob);

module.exports = router;