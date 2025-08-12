import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api';
import { Container, Typography, Card, CardContent, Box, CircularProgress, Grid, Button } from '@mui/material';
import { useNotification } from '../context/NotificationContext';

const HomePage = ({ token, user }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showNotification } = useNotification();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        // The request is made to the relative path, which the proxy will handle
        const res = await axios.get('/api/jobs');
        setJobs(res.data);
      } catch (err) {
        console.error('Error fetching jobs:', err);
        showNotification('Could not fetch jobs', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []); // This empty array ensures the effect runs once when the component loads

  const handleDelete = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job posting?')) {
      try {
        const config = {
          headers: {
            'x-auth-token': token
          }
        };
        // The request is made to the relative path
        await axios.delete(`/api/jobs/${jobId}`, config);
        setJobs(jobs.filter(job => job._id !== jobId));
        showNotification('Job deleted successfully', 'success');
      } catch (err) {
        console.error('Error deleting job:', err.response.data);
        showNotification(err.response.data.msg || 'Could not delete job', 'error');
      }
    }
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mt: 3 }}>
        Job Listings
      </Typography>
      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {jobs.map(job => (
            <Grid item xs={12} sm={6} md={4} key={job._id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <CardContent>
                  <Link to={`/job/${job._id}`} state={{ job }} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <Typography variant="h5" component="div">{job.title}</Typography>
                    <Typography sx={{ mb: 1.5 }} color="text.secondary">{job.company}</Typography>
                    <Typography variant="body2">{job.location}</Typography>
                  </Link>
                </CardContent>
                <Box sx={{ p: 2 }}>
                  {user && job.employer && user.id === job.employer._id && (
                    <Button variant="contained" color="error" onClick={() => handleDelete(job._id)} fullWidth>
                      Delete
                    </Button>
                  )}
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default HomePage;