import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, MenuItem, Alert, Card, CardContent } from '@mui/material';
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
    }
  }, [router.isReady, id]);

  const fetchActivityData = async () => {
    if (!id) {
      setError('El ID de la actividad no está disponible.');
      return;
    }

    setLoading(true);
    try {
      const data = await getActivityById(id); // Obtén los datos de la actividad por ID
      setFormData(data);
    } catch (error) {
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

      await updateActivity(id, updatedData); // Actualiza la actividad por ID
      router.push('/catalogs/activity'); // Redirige al usuario
    } catch (error) {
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
        <Card sx={{ borderRadius: 4, boxShadow: 3, mt: 4, p: 2 }}>
          <CardContent>
            <Typography variant="h4" component="h1" gutterBottom align="center">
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
          </CardContent>
        </Card>
      )}
    </Container>
  );
};

export default EditActivity;