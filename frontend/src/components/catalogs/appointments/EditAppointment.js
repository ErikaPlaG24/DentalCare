import React, { useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { getAppointmentById, updateAppointment, getAppointments } from '../../../services/appointment';//correcta
//import { getAllAppointments } from '../../../api/customerApi';//api fea
import Loading from '../../common/Loading';

const EditAppointment = () => {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [customers, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
    if (id) {
      fetchData();
    }
  }, [id]);

  const fetchAppointments = async () => {
    try {
      const result = await getAllAppointments();
      setAppointments(result);
    } catch (error) {
      console.error('Error fetching Appointments:', error);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await getAppointmentById(id);
      setFormData(data);
    } catch (error) {
      setError('Error fetching Appointment data: ' + error.message);
    } finally {
      setLoading(false);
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

  const handleUpdate = async () => {
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      const updated = new Date().toISOString();
      const updatedBy = user ? user.userName : 'unknown';
      const response = await updateAppointment({ ...formData, updatedBy, updated });
      if (response === 200) {
        setError('');
        router.push('/catalogs/Appointments');
      } else {
        setError('Error updating Appointment.');
      }
    } catch (error) {
      setError('Error updating Appointment: ' + error.message);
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
            Edit Appointment
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Autocomplete
            options={appointments}
            getOptionLabel={(option) => option.name}
            value={appointments.find(appointment => appointment.idappointment === formData.idAppointment) || null}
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
          <Button variant="contained" color="primary" onClick={handleUpdate} disabled={!isFormValid || loading} sx={{ mt: 2 }}>
            Update
          </Button>
          <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mt: 2, ml: 2 }}>
            Back
          </Button>
        </Box>
      }
    </Container>
  );
};

export default EditAppointment;