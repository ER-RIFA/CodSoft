const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('Connection error', err);
});

// Define Routes
app.use('/api/auth', require('./routes/auth.routes.js'));
app.use('/api/jobs', require('./routes/job.routes.js'));
app.use('/api/apply', require('./routes/application.routes.js'));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});