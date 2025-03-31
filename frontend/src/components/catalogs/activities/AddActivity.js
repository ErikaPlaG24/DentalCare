import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { AppBar, Toolbar, Container, TextField, Button, Typography, Box, MenuItem, Alert } from '@mui/material';
import { jwtDecode } from 'jwt-decode'; // Asegúrate de instalar esta biblioteca: npm install jwt-decode
import { createActivity } from '../../../services/activities';
import Loading from '../../common/Loading';

const stateMapping = {
  pendiente: 'Pendiente',
  completado: 'Completado',
  atrasado: 'Atrasado',
};

// Función para obtener el valor de una cookie específica
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
};

const AddActivity = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    state: 'pendiente', // Valor predeterminado
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [userId, setUserId] = useState(null);

  // Obtén el ID del usuario desde el token almacenado en las cookies
  useEffect(() => {
    const token = getCookie('token'); // Cambia 'token' por el nombre exacto de tu cookie
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        setUserId(decodedToken.userId); // Asegúrate de que el token tenga un campo "userId"
      } catch (err) {
        console.error('Error al decodificar el token:', err);
        setError('Error al obtener el ID del usuario.');
      }
    } else {
      setError('No se encontró un token en las cookies.');
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    const isValid = formData.name && formData.state && formData.message;
    setIsFormValid(isValid);
  }, [formData]);

  const validateForm = () => {
    if (!formData.name || !formData.state || !formData.message) {
      setError('Todos los campos son obligatorios.');
      return false;
    }

    setError('');
    return true;
  };

  const handleAdd = async () => {
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      if (!userId) {
        setError('El ID del usuario no está disponible.');
        setLoading(false);
        return;
      }

      const formattedData = {
        ...formData,
        id_user: userId, // Usa el ID del usuario obtenido del token
        status: formData.state, // Mapea el estado correctamente
        create_date: new Date().toISOString(), // Genera la fecha de creación
      };

      console.log('Datos enviados al backend:', formattedData); // Inspecciona los datos enviados

      // Realiza la solicitud al backend
      await createActivity(formattedData);

      // Redirige al usuario directamente
      router.push('/catalogs/activity');
    } catch (error) {
      console.error('Error al agregar la actividad:', error.response?.data || error.message);
      setError('Error al agregar la actividad: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Barra lateral */}
      <AppBar position="static">
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            height: '100vh',
            flexDirection: 'column',
            left: '0',
            position: 'fixed',
            width: '200px',
            backgroundColor: '#A8E6CF',
          }}
        >
          <Button
            variant="contained"
            color="primary"
            sx={{ mb: 2 }}
            onClick={() => router.push('/catalogs/activity')}
          >
            Activities
          </Button>
        </Toolbar>
      </AppBar>

      {/* Contenido principal */}
      <Container maxWidth="sm" sx={{ marginLeft: '200px' }}>
        {loading ? (
          <Loading />
        ) : (
          <Box sx={{ mt: 8 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Agregar Nueva Actividad
            </Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              label="Nombre"
              name="name"
              variant="outlined"
              fullWidth
              margin="normal"
              value={formData.name || ''}
              onChange={handleChange}
              required
            />
            <TextField
              label="Estado"
              name="state"
              select
              variant="outlined"
              fullWidth
              margin="normal"
              value={formData.state || ''}
              onChange={handleChange}
              required
            >
              {Object.entries(stateMapping).map(([key, value]) => (
                <MenuItem key={key} value={key}>
                  {value}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Mensaje"
              name="message"
              variant="outlined"
              fullWidth
              margin="normal"
              value={formData.message || ''}
              onChange={handleChange}
            />
            <Button variant="contained" color="primary" onClick={handleAdd} disabled={!isFormValid || loading} sx={{ mt: 2 }}>
              Agregar
            </Button>
            <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mt: 2, ml: 2 }}>
              Regresar
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default AddActivity;