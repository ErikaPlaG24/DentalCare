import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { getAppointmentById, updateAppointment } from '../../../services/appointment';
import Loading from '../../common/Loading';
import { getPatients, getDoctors } from '../../../services/users';

const EditAppointment = () => {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    Id_Patient: '',
    Id_Doctor: '',
    Date_Appointment: '',
    Appointment_status: 'pendiente',
    Comments: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchAppointmentData();
    fetchPatientsAndDoctors();
  }, [id]);

  const fetchAppointmentData = async () => {
    if (!id) return;
  setLoading(true);
  try {
    const data = await getAppointmentById(id);
    setFormData({
      ...data,
      id: data._id, // Asegúrate de incluir el ID de la cita
    });
  } catch (error) {
    setError('Error fetching appointment data: ' + error.message);
  } finally {
    setLoading(false);
  }
  };

  const fetchPatientsAndDoctors = async () => {
    try {
      const patientsResult = await getPatients();
      const doctorsResult = await getDoctors();
      setPatients(patientsResult);
      setDoctors(doctorsResult);
    } catch (error) {
      console.error('Error fetching patients or doctors:', error);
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

    const handleUpdate = async () => {
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      const updatedData = {
        ...formData,
        Date_Appointment: new Date(formData.Date_Appointment).toISOString(), // Convierte a formato ISO
      };
      console.log('Updating Appointment:', updatedData);
      const updatedAppointment = await updateAppointment(updatedData);
      if (updatedAppointment) {
        setError('');
        router.push('/catalogs/appointments');
      } else {
        setError('Error updating appointment.');
      }
    } catch (error) {
      console.error('Error updating appointment:', error);
      setError('Error updating appointment: ' + error.message);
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
            options={patients}
            getOptionLabel={(option) => option.userName}
            value={patients.find(patient => patient._id === formData.Id_Patient) || null}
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
            value={doctors.find(doctor => doctor._id === formData.Id_Doctor) || null}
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
            value={formData.Date_Appointment || ''}
            onChange={handleChange}
            required
          />
            <TextField
            label="Appointment Status"
            name="Appointment_status"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Appointment_status || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Comments"
            name="Comments"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Comments || ''}
            onChange={handleChange}
          />
          <Button variant="contained" color="primary" onClick={handleUpdate} disabled={loading} sx={{ mt: 2 }}>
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