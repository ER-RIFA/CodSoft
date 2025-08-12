const Job = require('../models/job.model.js');
const axios = require('axios'); // Import axios

// createJob and getJobById functions remain the same...
exports.createJob = async (req, res) => {
    const { title, description, company, location } = req.body;
    try {
        const newJob = new Job({
            title,
            description,
            company,
            location,
            employer: req.user.id
        });
        const job = await newJob.save();
        res.json(job);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate('employer', 'name email');
        if (!job) {
            return res.status(404).json({ msg: 'Job not found' });
        }
        res.json(job);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// This function is now updated
exports.getAllJobs = async (req, res) => {
    try {
        // 1. Get jobs from our own database
        const localJobs = await Job.find().populate('employer', 'name email');

        // 2. Get jobs from Adzuna API
        const adzunaResponse = await axios.get(
          `https://api.adzuna.com/v1/api/jobs/gb/search/1?app_id=${process.env.ADZUNA_APP_ID}&app_key=${process.env.ADZUNA_APP_KEY}&results_per_page=20&what=javascript%20developer&content-type=application/json`
        );

        console.log ('Adzuna API response : ', adzunaResponse.data);

        // 3. Format the Adzuna jobs to match our job structure
        const adzunaJobs = adzunaResponse.data.results.map(job => ({
            _id: job.id,
            title: job.title,
            company: job.company.display_name,
            location: job.location.display_name,
            description: job.description,
        }));

        // 4. Combine our local jobs with Adzuna jobs
        const allJobs = [...localJobs, ...adzunaJobs];
        res.json(allJobs);

    } catch (err) {
        console.error(err.message);
        // If the API fails, just return local jobs so the app doesn't crash
        try {
            const localJobs = await Job.find().populate('employer', 'name email');
            res.json(localJobs);
        } catch (localErr) {
            res.status(500).send('Server Error');
        }
    }
};

//@desc    delete a job
//@route   delete /api/jobs/:id

exports.deleteJob = async (req, res) => {
    try {
        constjob = await Job.findById (req.params.id);

        //check if job exists
        if (!job) {
            return res.status(404).json({ msg : 'Job not found'});
        }

        if (job.employer.toString() !== req.user.id) {
            return res.status(401).json({ msg : 'User not authorized' });
        }

        await Job.findByIdAndDelete(req.params.id);

        res.json({ msg : 'Job removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};