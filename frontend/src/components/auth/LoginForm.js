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
  
      // Espera a que el rol esté disponible antes de redirigir
      const checkRoleAndRedirect = () => {
        const role = user?.role; // Obtén el rol del usuario
        if (!role) {
          console.log('Rol aún no disponible. Esperando...');
          setTimeout(checkRoleAndRedirect, 100); // Reintenta después de 100ms
          return;
        }
  
        // Redirige según el rol del usuario
        switch (role) {
          case 'Admin':
            router.push('/HomeAdmin');
            break;
          case 'Doctor':
            router.push('/DoctorDashboard');
            break;
          case 'Patient':
            router.push('/patient');
            break;
          case 'Assistent':
            router.push('/assistent');
            break;
          default:
            router.push('/dashboard'); // Página por defecto
            break;
        }
      };
  
      checkRoleAndRedirect(); // Llama a la función para verificar el rol y redirigir
    } catch (error) {
      console.error('Login error:', error); // Registra el error en la consola
      setError(null); // No muestra errores al usuario
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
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