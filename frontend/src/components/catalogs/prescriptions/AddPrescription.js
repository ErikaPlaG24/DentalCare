import React, { useContext, useState, useEffect } from 'react';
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
    date: new Date().toISOString(),
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchPatientsAndDoctors();
  }, []);

  const fetchPatientsAndDoctors = async () => {
    try {
      const patientsResult = await getPatients(); // Cambia esto si tienes un servicio específico para pacientes
      setPatients(patientsResult);
    } catch (error) {
      console.error('Error fetching patients:', error);
      setError('Error fetching patients.');
    }
  };

  
const fetchAppointmentByPatientId = async (patientId) => {
  try {
    // Llama al servicio para obtener la cita asociada al paciente
    const appointment = await getAppointmentsByPatient (patientId);

    // Actualiza el estado con el ID de la cita
    setFormData((prevFormData) => ({
      ...prevFormData,
      Id_Appointment: appointment.id, // Asegúrate de que `appointment.id` sea el campo correcto
    }));
  } catch (error) {
    console.error('Error fetching appointment:', error);
    setError('Error fetching appointment.');
  }
};
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

   const handlePatientChange = async (event, value) => {
    if (value) {
      try {
        // Actualiza el ID del paciente en el estado
        setFormData({ ...formData, patientId: value.id });
  
        // Llama al servicio para obtener la cita asociada al paciente
        const appointment = await getAppointmentsByPatient(value.id);
  
        // Actualiza el estado con el ID de la cita
        setFormData((prevFormData) => ({
          ...prevFormData,
          patientId: value.id,
          Id_Appointment: appointment.id, // Asegúrate de que `appointment.id` sea el campo correcto
        }));
      } catch (error) {
        console.error('Error fetching appointment:', error);
        setError('Error fetching appointment.');
      }
    } else {
      // Limpia los campos relacionados si no hay un paciente seleccionado
      setFormData({ ...formData, patientId: '', Id_Appointment: '' });
    }
  };

  const handleDoctorChange = (event, value) => {
    setFormData({ ...formData, doctorId: value ? value.id : '' });
  };

  useEffect(() => {
    const isValid =
      formData.patientId &&
      formData.doctorId &&
      formData.medication &&
      formData.dosage &&
      formData.instructions;
    setIsFormValid(isValid);
    console.log('Form Data:', formData);
    console.log('Is Form Valid:', isValid);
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
              <TextField
                label="Age"
                name="age"
               type="number"
               variant="outlined"
  fullWidth
  margin="normal"
  value={formData.age || ''}
  onChange={handleChange}
  required
/>
<TextField
  label="Medicine"
  name="medicine"
  variant="outlined"
  fullWidth
  margin="normal"
  value={formData.medicine || ''}
  onChange={handleChange}
  required
/>
<TextField
  label="Prescription"
  name="prescription"
  variant="outlined"
  fullWidth
  margin="normal"
  value={formData.prescription || ''}
  onChange={handleChange}
  required
/>
            <TextField
            label="Appointment ID"
            name="Id_Appointment"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Id_Appointment || ''}
            onChange={handleChange}
            required
          />
          <Button
            variant="contained"
            color={isFormValid ? 'success' : 'primary'      } // Cambia a verde si es válido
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