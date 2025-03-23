import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { addAppointment, getAppointments } from '../../../services/appointment';
import Loading from '../../common/Loading';

const AddAppointment = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const result = await getAppointments();
      setAppointments(result);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAppointmentChange = (event, value) => {
    setFormData({ ...formData, idAppointment: value ? value.idAppointment : '' });
  };

  useEffect(() => {
    const isValid = formData.name && formData.position && formData.email && formData.phone && formData.idAppointment;
    setIsFormValid(isValid);
  }, [formData]);

  const validateForm = () => {
    if (!formData.name || !formData.position || !formData.email || !formData.phone || !formData.idAppointment) {
      setError('All fields are required.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Invalid email format.');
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
      const created = new Date().toISOString();
      const createdBy = 'unknown'; // Ajusta esto según sea necesario
      const appointment = await addAppointment({ ...formData, createdBy, created });
      if (appointment) {
        setError('');
        router.push('/catalogs/appointments');
      } else {
        setError('Error adding appointment.');
      }
    } catch (error) {
      setError('Error adding appointment: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Container maxWidth="sm">
      {loading ? <Loading /> :
        <Box sx={{ mt: 8 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Add New Appointment
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Autocomplete
            options={appointments}
            getOptionLabel={(option) => option.name}
            onChange={handleAppointmentChange}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Appointment"
                variant="outlined"
                fullWidth
                margin="normal"
                required
              />
            )}
          />
          <TextField
            label="Name"
            name="name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.name || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Position"
            name="position"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.position || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Email"
            name="email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.email || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Phone"
            name="phone"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.phone || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Notes"
            name="notes"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.notes || ''}
            onChange={handleChange}
          />
          <Button variant="contained" color="primary" onClick={handleAdd} disabled={!isFormValid || loading} sx={{ mt: 2 }}>
            Add
          </Button>
          <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mt: 2, ml: 2 }}>
            Back
          </Button>
        </Box>
      }
    </Container>
  );
};

export default AddAppointment;