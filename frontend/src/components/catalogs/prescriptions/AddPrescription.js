import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { getPrescriptions, addPrescription } from '../../../services/prescription';
import { getPatients } from '../../../services/users';
import { getAppointmentsByPatient } from '../../../services/appointment';
import Loading from '../../common/Loading';

const AddPrescription = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    medication: '',
    dosage: '',
    instructions: '',
    date: new Date().toISOString().split('T')[0], // Fecha actual en formato YYYY-MM-DD
    Id_Appointment: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const patientsResult = await getPatients();
      setPatients(patientsResult);
    } catch (error) {
      console.error('Error fetching patients:', error);
      setError('Error fetching patients.');
    }
  };

        const fetchAppointmentsByPatient = async (patientId) => {
      try {
        console.log('Patient ID:', patientId); // Verifica el ID aquí
        const { message, appointments } = await getAppointmentsByPatient(patientId);
        if (message) {
          setError(message); // Muestra el mensaje de error si no hay citas
        } else {
          setError(''); // Limpia el mensaje de error si hay citas
        }
        setAppointments(appointments);
      } catch (error) {
        console.error('Error fetching appointments:', error); // Log del error
        setError('Error fetching appointments.');
      }
    };



    
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePatientChange = async (event, value) => {
    if (value) {
      console.log('Selected patient:', value); 
      setFormData({ ...formData, patientId: value._id });
      await fetchAppointmentsByPatient(value._id);
    } else {
      setFormData({ ...formData, patientId: '', Id_Appointment: '' });
      setAppointments([]);
    }
  };

  const handleAppointmentChange = (event, value) => {
    setFormData({ ...formData, Id_Appointment: value ? value._id : '' });
  };

  useEffect(() => {
    const isValid =
      formData.patientId &&
      formData.doctorId &&
      formData.medication &&
      formData.dosage &&
      formData.instructions &&
      formData.Id_Appointment;
    setIsFormValid(isValid);
  }, [formData]);

  const validateForm = () => {
    if (!isFormValid) {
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
      const status = await addPrescription(formData);
      if (status === 200) {
        setError('');
        router.push('/catalogs/prescriptions');
      } else {
        setError('Error adding prescription.');
      }
    } catch (error) {
      setError('Error adding prescription: ' + error.message);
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
            Add New Prescription
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Date"
            name="date"
            type="date"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.date || ''}
            onChange={handleChange}
            required
            InputLabelProps={{
              shrink: true,
            }}
          />
                   <Autocomplete
            options={patients}
            getOptionLabel={(option) => option.userName || ''}
            onChange={handlePatientChange}
            renderOption={(props, option) => (
              <li {...props} key={option._id}> {/* Usa _id como clave única */}
                {option.userName}
              </li>
            )}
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
            options={appointments}
            getOptionLabel={(option) => `${option.Date_Appointment} - ${option.Appointment_status}`}
            onChange={handleAppointmentChange}
            renderOption={(props, option) => (
              <li {...props} key={option._id}> {/* Usa _id como clave única */}
                {`${option.Date_Appointment} - ${option.Appointment_status}`}
              </li>
            )}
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
            label="Medicine"
            name="medication"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.medication || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Dosage"
            name="dosage"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.dosage || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Instructions"
            name="instructions"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.instructions || ''}
            onChange={handleChange}
            required
          />
          <Button
            variant="contained"
            color={isFormValid ? 'success' : 'primary'}
            onClick={handleAdd}
            disabled={!isFormValid || loading}
            sx={{ mt: 2 }}
          >
            Add
          </Button>
          <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mt: 2, ml: 2 }}>
            Back
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default AddPrescription;