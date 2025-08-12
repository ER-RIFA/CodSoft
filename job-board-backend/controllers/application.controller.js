const Application = require('../models/application.model.js');

// @desc    Apply to a job
// @route   POST /api/apply/:jobId
exports.applyToJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const candidateId = req.user.id;

    // Check if the user has already applied for this job
    const existingApplication = await Application.findOne({ job: jobId, candidate: candidateId });

    if (existingApplication) {
      return res.status(400).json({ msg: 'You have already applied for this job' });
    }

    // Note: In a real-world app, you'd handle a resume file upload here.
    // For simplicity, we'll use a placeholder.
    const newApplication = new Application({
      job: jobId,
      candidate: candidateId,
      resume: 'placeholder.pdf' // Placeholder for the resume
    });

    await newApplication.save();

    res.status(201).json({ msg: 'Application submitted successfully' });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};