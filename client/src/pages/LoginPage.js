import React, { useState } from 'react';
import axios from '../api';
import { jwtDecode } from 'jwt-decode'; // Import jwt-decode
import { Container, Box, Typography, TextField, Button } from '@mui/material';
import { useNotification } from '../context/NotificationContext';

// Component now accepts setUser
const LoginPage = ({ setToken, setUser }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { email, password } = formData;
  const { showNotification } = useNotification();

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const user = { email, password };
      const config = { headers: { 'Content-Type': 'application/json' } };
      const body = JSON.stringify(user);
      const res = await axios.post('http://localhost:5000/api/auth/login', body, config);

      const token = res.data.token;
      setToken(token);
      const decodedUser = jwtDecode(token); // Decode the token
      setUser(decodedUser.user); // Set the user state in App.js

      showNotification('Login successful!', 'success');
    } catch (err) {
      showNotification('Login failed. Invalid credentials.', 'error');
    }
  };

  return (
    // JSX remains the same
    <Container component="main" maxWidth="xs">
        <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 3, borderRadius: 2, boxShadow: 3, backgroundColor: 'white' }}>
            <Typography component="h1" variant="h5">Login</Typography>
            <Box component="form" onSubmit={onSubmit} sx={{ mt: 1 }}>
                <TextField margin="normal" required fullWidth id="email" label="Email Address" name="email" value={email} onChange={onChange} autoFocus />
                <TextField margin="normal" required fullWidth name="password" label="Password" type="password" id="password" value={password} onChange={onChange} />
                <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>Login</Button>
            </Box>
        </Box>
    </Container>
  );
};

export default LoginPage;