import React, { useState, useContext } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { login as loginUser } from '../../services/auth';
import { AuthContext } from '../../context/authcontext';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const router = useRouter();
  const { login, user } = useContext(AuthContext); // Obtén el usuario y la función login del contexto

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser(email, password);
      console.log('Login response:', data); // Verifica qué datos devuelve el backend
      document.cookie = `token=${data.token}; path=/`;
      document.cookie = `refreshToken=${data.refreshToken}; path=/`;
      login(data.token); // Llama a la función login del contexto para establecer el usuario

      // Redirige según el rol del usuario desde el contexto
      if (user && user.role) {
        if (user.role === 'Admin') {
          router.push('/HomeAdmin');
        } else if (user.role === 'Doctor') {
          router.push('/DoctorDashboard');
        } else if (user.role === 'Patient') {
          router.push('/dashboard');
        } else if (user.role === 'Assistent') {
          router.push('/assistent');
        } else {
          router.push('/dashboard'); // Página por defecto
        }
      } else {
        console.error('User is not defined or role is missing');
      }
    } catch (error) {
      console.error('Login error:', error); // Registra el error en la consola
      setError(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        {error && (
          <Typography variant="body1" color="error" gutterBottom>
            {error}
          </Typography>
        )}
        <form onSubmit={handleLogin}>
          <TextField
            label="Email"
            type="email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Contraseña"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Iniciar Sesión
          </Button>
        </form>
      </Box>
    </Container>
  );
};

export default LoginForm;