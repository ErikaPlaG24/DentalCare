import React, { useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { addPrescription } from '../../../services/prescription';
import { getPatients } from '../../../services/users';
import { getAppointmentsByPatient } from '../../../services/appointment';
import { getUserById } from '../../../services/users'; // Importa la función para obtener los detalles del doctor
import Loading from '../../common/Loading';
import { AuthContext } from '../../../context/authcontext'; // Importa el contexto de autenticación
import jsPDF from 'jspdf'; // Importa jsPDF para generar el PDF

const AddPrescription = () => {
  const router = useRouter();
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
  const [doctors, setDoctors] = useState({}); // Almacena los detalles de los doctores

  // Verifica si el usuario está autenticado
  useEffect(() => {
    console.log('Authenticated user:', user); // Verifica el valor de user en la consola
    if (!user || !user.id) { // Verifica que el usuario esté autenticado y tenga un ID válido
      console.error('User is not authenticated or ID is missing');
      router.push('/auth/login'); // Redirige al inicio de sesión si el usuario no está autenticado
    }
  }, [user]);

  // Obtiene la lista de pacientes al cargar el componente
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
      const appointments = await getAppointmentsByPatient(patientId);
      setAppointments(appointments || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setError('Error fetching appointments.');
    }
  };

  // Obtiene los detalles de los doctores
   const fetchDoctors = async () => {
    const doctorDetails = {};
    try {
      if (user && user.id) {
        const doctor = await getUserById(user.id); // Obtén los detalles del doctor autenticado
        doctorDetails[user.id] = doctor.userName || 'N/A'; // Almacena el nombre del doctor
      }
      setDoctors(doctorDetails); // Actualiza el estado con los detalles del doctor
    } catch (error) {
      console.error('Error fetching doctor details:', error);
    }
  };
  useEffect(() => {
    fetchDoctors();
  }, []);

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

        const generatePDF = (prescription) => {
      const doc = new jsPDF();
    
      // Título del documento
      doc.setFontSize(18);
      doc.text('Prescription Details', 10, 10);
    
      // Detalles de la prescripción
      doc.setFontSize(12);
      doc.text(`Patient: ${prescription.Patient}`, 10, 30);
      doc.text(`Age: ${prescription.Age}`, 10, 40);
    
      // Verifica si el nombre del doctor está disponible
      const doctorName = doctors[prescription.Id_Doctor] || 'N/A';
      doc.text(`Doctor: ${doctorName}`, 10, 50); // Usa el nombre del doctor
    
      doc.text(`Medication: ${prescription.Medicine}`, 10, 60);
      doc.text(`Instructions: ${prescription.Prescription}`, 10, 70);
    
      // Mostrar la fecha de la cita
      doc.text(
        `Appointment Date: ${
          prescription.AppointmentDate
            ? new Date(prescription.AppointmentDate).toLocaleDateString()
            : 'N/A'
        }`,
        10,
        80
      );
    
      // Guardar el archivo PDF
      doc.save(`Prescription_${prescription.Patient}.pdf`);
    };
  const handleAdd = async () => {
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

      console.log('Data being sent to backend:', payload);
      const response = await addPrescription(payload);
      console.log('Response from backend:', response);

      if (response.status === 200 || response.status === 201) {
        setError('');
        // Generar el PDF
        const prescriptionWithAppointment = {
          ...payload,
          AppointmentDate: appointments.find(
            (appointment) => appointment._id === formData.Id_Appointment
          )?.Date_Appointment, // Obtén la fecha de la cita
        };
        generatePDF(prescriptionWithAppointment);
        router.push('/catalogs/prescription');
      } else {
        setError('Error adding prescription.');
      }
    } catch (error) {
      console.error('Error adding prescription:', error.response?.data || error.message);
      setError('Error adding prescription: ' + (error.response?.data?.message || error.message));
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
          <Autocomplete
            options={patients}
            getOptionLabel={(option) => option.userName || ''}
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