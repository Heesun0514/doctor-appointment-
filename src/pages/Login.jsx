import React, { useState } from 'react';
import { 
  Button, 
  TextField, 
  Card, 
  Typography, 
  Box,
  Avatar,
  Container,
  Link,
  Grid,
  Alert,
  IconButton,
  InputAdornment
} from '@mui/material';
import { 
  LockOutlined as LockIcon,
  Visibility,
  VisibilityOff,
  Email as EmailIcon
} from '@mui/icons-material';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Login attempt with:', formData);
    // Add your login logic here
  };

  return (
    <Container component="main" maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          py: 4
        }}
      >
        <Card 
          elevation={6} 
          sx={{ 
            p: 5, 
            width: '100%', 
            maxWidth: 500,
            borderRadius: 3
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Avatar 
              sx={{ 
                width: 60, 
                height: 60, 
                bgcolor: 'primary.main',
                margin: '0 auto 16px'
              }}
            >
              <LockIcon fontSize="large" />
            </Avatar>
            <Typography component="h1" variant="h4" gutterBottom>
              Doctor Portal
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Sign in to manage appointments and patients
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            Use your hospital email and password to login
          </Alert>

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Hospital Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              autoFocus
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />
            
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Box sx={{ mt: 2, mb: 2, textAlign: 'right' }}>
              <Link href="#" variant="body2">
                Forgot password?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ 
                mt: 2, 
                mb: 3, 
                py: 1.5,
                fontSize: '1.1rem'
              }}
            >
              Sign In
            </Button>

            <Grid container justifyContent="space-between">
              <Grid item>
                <Link href="#" variant="body2">
                  Create new account
                </Link>
              </Grid>
              <Grid item>
                <Link href="#" variant="body2">
                  Need help?
                </Link>
              </Grid>
            </Grid>
          </Box>
        </Card>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Secure login powered by React + Material UI
          </Typography>
          <Typography variant="caption" color="text.secondary">
            v1.0.0 • {new Date().getFullYear()}
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default Login;