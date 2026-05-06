'use client';
import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Paper, Alert, CircularProgress } from '@mui/material';
import { useStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  // क्रेडेंशियल्स: emilys / emilyspass
  const [username, setUsername] = useState('emilys'); 
  const [password, setPassword] = useState('emilyspass');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const setToken = useStore((state) => state.setToken);
  const router = useRouter();

  const handleLogin = async () => {
    setError(''); 
    setLoading(true);
    try {
      const res = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username,
          password: password,
          expiresInMins: 60, 
        }),
      });

      const data = await res.json();
      // यह लाइन आपको ब्राउज़र कंसोल (F12) में एरर देखने में मदद करेगी
      console.log("API Response:", data); 

      if (res.ok && data.token) {
        setToken(data.token);
        localStorage.setItem('token', data.token);
        router.push('/users'); // सफल लॉगिन के बाद यूजर्स लिस्ट पर भेजें
      } else {
        // 'data.message' में API द्वारा भेजा गया एरर कारण दिखेगा
        setError(data.message || 'Login Failed. Please check your username and password.');
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError("Server error. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={6} sx={{ p: 4, width: '100%', borderRadius: 2 }}>
          <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
            Admin Login
          </Typography>
          
          <Typography variant="body2" align="center" sx={{ mb: 3, color: 'text.secondary' }}>
            Frontend Technical Assessment
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <TextField 
            fullWidth 
            label="Username" 
            margin="normal" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            disabled={loading}
          />
          <TextField 
            fullWidth 
            label="Password" 
            type="password" 
            margin="normal" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            disabled={loading}
          />
          
          <Button 
            fullWidth 
            variant="contained" 
            size="large"
            sx={{ mt: 4, py: 1.5, fontSize: '1rem' }} 
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}