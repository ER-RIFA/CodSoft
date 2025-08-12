const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware.js');
const { createJob, getAllJobs, getJobById, deleteJob } = require('../controllers/job.controller.js');

router.post('/', authMiddleware, createJob);
router.get('/', getAllJobs);
router.get('/:id', getJobById);
router.delete('/:id', authMiddleware, deleteJob);

module.exports = router;