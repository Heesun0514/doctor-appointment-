import React from 'react';
import { Button, TextField, Card, Typography, Box } from '@mui/material';

const Login = () => {
  return (
    <Box 
      display="flex" 
      justifyContent="center" 
      alignItems="center" 
      minHeight="100vh"
    >
      <Card sx={{ padding: 4, maxWidth: 400 }}>
        <Typography variant="h4" gutterBottom align="center">
          Doctor Appointment System
        </Typography>
        <Typography variant="h6" gutterBottom align="center">
          Login
        </Typography>
        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          margin="normal"
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          margin="normal"
        />
        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
        >
          Sign In
        </Button>
      </Card>
    </Box>
  );
};

export default Login;