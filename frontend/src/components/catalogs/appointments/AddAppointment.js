import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { addAppointment, getAppointments } from '../../../services/appointment';
import Loading from '../../common/Loading';
import { getPatients, getDoctors } from '../../../services/users';

const AddAppointment = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    Id_Patient: '',
    Id_Doctor: '',
    Date_Appointment: '',
    Appointment_status: 'pendiente',
    Comments: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      // Aquí puedes agregar funciones para obtener pacientes y doctores
      const patientsResult = await getPatients(); // Cambia esto por la API real para obtener pacientes
      const doctorsResult = await getDoctors(); // Cambia esto por la API real para obtener doctores
      setPatients(patientsResult);
      setDoctors(doctorsResult);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePatientChange = (event, value) => {
    setFormData({ ...formData, Id_Patient: value ? value._id : '' });
  };

  const handleDoctorChange = (event, value) => {
    setFormData({ ...formData, Id_Doctor: value ? value._id : '' });
  };

  const validateForm = () => {
    if (!formData.Id_Patient || !formData.Id_Doctor || !formData.Date_Appointment || !formData.Appointment_status) {
      setError('All fields are required.');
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
      const appointment = await addAppointment(formData);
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
            options={patients}
            getOptionLabel={(option) => option.userName}
            onChange={handlePatientChange}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Patient"
                variant="outlined"
                fullWidth
                margin="normal"
                required
              />
            )}
          />
          <Autocomplete
            options={doctors}
            getOptionLabel={(option) => option.userName}
            onChange={handleDoctorChange}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Doctor"
                variant="outlined"
                fullWidth
                margin="normal"
                required
              />
            )}
          />
          <TextField
            label="Date Appointment"
            name="Date_Appointment"
            type="datetime-local"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Date_Appointment}
            onChange={handleChange}
            required
          />
          <TextField
            label="Comments"
            name="Comments"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Comments}
            onChange={handleChange}
          />
          <Button variant="contained" color="primary" onClick={handleAdd} disabled={loading} sx={{ mt: 2 }}>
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