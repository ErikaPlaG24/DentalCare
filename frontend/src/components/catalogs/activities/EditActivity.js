import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, MenuItem, Alert } from '@mui/material';
import { getActivityById, updateActivity } from '../../../services/activities';
import Loading from '../../common/Loading';

const stateMapping = {
  pendiente: 'Pendiente',
  completado: 'Completado',
  atrasado: 'Atrasado',
};

const EditActivity = () => {
  const router = useRouter();
  const { id } = router.query; // Obtén el ID de la actividad desde la URL
  const [formData, setFormData] = useState({
    name: '',
    state: 'pendiente',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  // Este useEffect se asegura de que el ID esté disponible antes de realizar la solicitud
  useEffect(() => {
    if (router.isReady && id) {
      fetchActivityData();
    } else if (!router.isReady) {
      console.log('Esperando a que router.query esté listo...');
    } else {
      console.warn('El ID no está disponible en router.query.');
    }
  }, [router.isReady, id]);

  const fetchActivityData = async () => {
    if (!id) {
      setError('El ID de la actividad no está disponible.');
      console.error('El ID de la actividad es undefined.');
      return;
    }

    setLoading(true);
    try {
      console.log('ID enviado al backend:', id); // Inspecciona el ID
      const data = await getActivityById(id); // Obtén los datos de la actividad por ID
      setFormData(data);
    } catch (error) {
      console.error('Error al obtener los datos de la actividad:', error.response?.data || error.message);
      setError('Error al obtener los datos de la actividad: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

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

   const handleUpdate = async () => {
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      const updatedData = {
        ...formData,
        status: formData.state, // Asegúrate de mapear el estado al campo status
        update_date: new Date().toISOString(), // Agrega la fecha de actualización
      };
  
      console.log('Datos enviados al backend:', updatedData); // Inspecciona los datos enviados
  
      const updatedActivity = await updateActivity(id, updatedData); // Actualiza la actividad por ID
      console.log('Datos actualizados recibidos del backend:', updatedActivity); // Inspecciona los datos recibidos
  
      router.push('/catalogs/activity'); // Redirige al usuario
    } catch (error) {
      console.error('Error al actualizar la actividad:', error.response?.data || error.message);
      setError('Error al actualizar la actividad: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Container maxWidth="sm">
      {loading ? (
        <Loading />
      ) : (
        <Box sx={{ mt: 8 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Editar Actividad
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
          <Button
            variant="contained"
            color="primary"
            onClick={handleUpdate}
            disabled={!isFormValid || loading}
            sx={{ mt: 2 }}
          >
            Actualizar
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={handleBack}
            sx={{ mt: 2, ml: 2 }}
          >
            Regresar
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default EditActivity;