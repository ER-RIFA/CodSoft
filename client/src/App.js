import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import JobDetailPage from './pages/JobDetailPage';
import './App.css';
import { NotificationProvider } from './context/NotificationContext';

function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null); // Add state for the user object

  return (
    <NotificationProvider>
      <Router>
        <Navbar token={token} setToken={setToken} setUser={setUser} /> {/* Pass setUser to Navbar */}
        <main className="container">
          <Routes>
            {/* Pass the user object to the HomePage */}
            <Route path="/" element={<HomePage token={token} user={user} />} />
            <Route path="/login" element={<LoginPage setToken={setToken} setUser={setUser} />} /> {/* Pass setUser to LoginPage */}
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/job/:id" element={<JobDetailPage token={token} />} />
          </Routes>
        </main>
      </Router>
    </NotificationProvider>
  );
}

export default App;