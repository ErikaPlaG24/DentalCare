import React, { useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { getPrescriptionById, updatePrescription } from '../../../services/prescription';
import { getPatients } from '../../../services/users';
import { getAppointmentsByPatient } from '../../../services/appointment';
import Loading from '../../common/Loading';
import { AuthContext } from '../../../context/authcontext'; // Importa el contexto de autenticación

const EditPrescription = () => {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useContext(AuthContext); // Obtén el usuario autenticado desde el contexto
  const [formData, setFormData] = useState({
    Patient: '',
    Id_Patient: '',
    Age: '',
    Medicine: '',
    Prescription: '',
    Id_Appointment: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  // Verifica si el usuario está autenticado
  useEffect(() => {
    console.log('Authenticated user:', user); // Verifica el valor de user en la consola
    if (!user || !user.id) { // Verifica que el usuario esté autenticado y tenga un ID válido
      console.error('User is not authenticated or ID is missing');
      router.push('/auth/login'); // Redirige al inicio de sesión si el usuario no está autenticado
    }
  }, [user]);

  // Obtiene los datos de la prescripción y los pacientes al cargar el componente
  useEffect(() => {
    if (id) {
      fetchPrescriptionData();
      fetchPatients();
    }
  }, [id]);

  const fetchPrescriptionData = async () => {
    setLoading(true);
    try {
      const prescription = await getPrescriptionById(id);
      setFormData({
        Patient: prescription.Patient,
        Id_Patient: prescription.Id_Patient,
        Age: prescription.Age,
        Medicine: prescription.Medicine,
        Prescription: prescription.Prescription,
        Id_Appointment: prescription.Id_Appointment,
      });
      if (prescription.Id_Patient) {
        await fetchAppointmentsByPatient(prescription.Id_Patient);
      }
    } catch (error) {
      console.error('Error fetching prescription data:', error);
      setError('Error fetching prescription data.');
    } finally {
      setLoading(false);
    }
  };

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
    console.log('Fetching appointments for patient ID:', patientId); // Verifica el ID en la consola
    try {
      const appointments = await getAppointmentsByPatient(patientId);
      setAppointments(appointments || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setAppointments([]); // Establece un arreglo vacío en caso de error
      setError('Error fetching appointments.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePatientChange = async (event, value) => {
    if (value) {
      setFormData({
        ...formData,
        Patient: value.userName,
        Id_Patient: value._id,
        Age: value.age || '',
      });
      await fetchAppointmentsByPatient(value._id);
    } else {
      setFormData({ ...formData, Patient: '', Id_Patient: '', Age: '', Id_Appointment: '' });
      setAppointments([]);
    }
  };

  const handleAppointmentChange = (event, value) => {
    setFormData({ ...formData, Id_Appointment: value ? value._id : '' });
  };

  useEffect(() => {
    const isValid =
      formData.Patient &&
      formData.Id_Patient &&
      formData.Age &&
      formData.Medicine &&
      formData.Prescription &&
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

  const handleUpdate = async () => {
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      const payload = {
        Patient: formData.Patient,
        Id_Patient: formData.Id_Patient,
        Age: Number(formData.Age),
        Medicine: formData.Medicine,
        Prescription: formData.Prescription,
        Id_Appointment: formData.Id_Appointment,
        Id_Doctor: user.id, // Asigna automáticamente el ID del usuario autenticado
      };

      console.log('Data being sent to backend for update:', payload);
      const response = await updatePrescription(id, payload);
      console.log('Response from backend:', response);

      if (response.status === 200 || response.status === 204) {
        setError('');
        router.push('/catalogs/prescription');
      } else {
        setError('Error updating prescription.');
      }
    } catch (error) {
      console.error('Error updating prescription:', error.response?.data || error.message);
      setError('Error updating prescription: ' + (error.response?.data?.message || error.message));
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
            Edit Prescription
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Autocomplete
            options={patients}
            getOptionLabel={(option) => option.userName || ''}
            value={patients.find((patient) => patient._id === formData.Id_Patient) || null}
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
            name="Age"
            type="number"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Age || ''}
            onChange={handleChange}
            required
          />
          <Autocomplete
            options={appointments || []}
            getOptionLabel={(option) => `${new Date(option.Date_Appointment).toLocaleString()} - ${option.Appointment_status}`}
            value={appointments.find((appointment) => appointment._id === formData.Id_Appointment) || null}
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
            label="Medicine"
            name="Medicine"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Medicine || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Prescription"
            name="Prescription"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Prescription || ''}
            onChange={handleChange}
            required
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleUpdate}
            disabled={!isFormValid || loading}
            sx={{ mt: 2 }}
          >
            Update
          </Button>
          <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mt: 2, ml: 2 }}>
            Back
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default EditPrescription;