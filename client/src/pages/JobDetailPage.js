import React, { useState, useEffect } from 'react';
import axios from '../api';
import { useParams, useLocation } from 'react-router-dom';
import { Container, Typography, Box, CircularProgress } from '@mui/material';

const JobDetailPage = () => {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const location = useLocation(); // Hook to get the state passed in the Link

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        // If job data was passed in the link, use it immediately
        if (location.state && location.state.job) {
          setJob(location.state.job);
        } else {
          // Otherwise, fetch it from the API
          const res = await axios.get(`http://localhost:5000/api/jobs/${id}`);
          setJob(res.data);
        }
      } catch (err) {
        console.error('Error fetching job details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id, location.state]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  if (!job) {
    return <Typography>Job not found.</Typography>;
  }

  return (
    <Container>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>{job.title}</Typography>
        <Typography variant="h5" component="h2" color="text.secondary">{job.company}</Typography>
        <Typography variant="h6" sx={{ mt: 1 }}>{job.location}</Typography>
        <Typography variant="body1" sx={{ mt: 3 }}>{job.description}</Typography>
        {/* Some Adzuna jobs don't have an 'employer' field */}
        {job.employer && <Typography sx={{ mt: 3 }}><strong>Posted By:</strong> {job.employer.name}</Typography>}
      </Box>
    </Container>
  );
};

export default JobDetailPage;