import React, { useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Alert, Autocomplete, Card, CardContent } from '@mui/material';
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
    Id_Doctor: '', // Agrega el campo Id_Doctor
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [doctorName, setDoctorName] = useState(''); // Almacena el nombre del doctor

  // Verifica si el usuario está autenticado y es un doctor
  useEffect(() => {
    if (!user || !user.id || user.role !== 'Doctor') {
      console.error('User is not authenticated or not authorized');
      router.push('/auth/login'); // Redirige al inicio de sesión si el usuario no está autenticado o no es un doctor
    } else {
      setFormData((prev) => ({ ...prev, Id_Doctor: user.id })); // Asigna automáticamente el ID del doctor
      fetchDoctorName(user.id); // Obtén el nombre del doctor
    }
  }, [user]);

  const fetchDoctorName = async (doctorId) => {
    try {
      const doctor = await getUserById(doctorId); // Obtén los detalles del doctor desde el backend
      setDoctorName(doctor.userName || 'N/A'); // Almacena el nombre del doctor
    } catch (error) {
      console.error('Error fetching doctor name:', error);
      setDoctorName('N/A');
    }
  };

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

  const handleBack = () => {
    router.back(); // Redirige a la página anterior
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
    doc.text(`Doctor: ${doctorName}`, 10, 50); // Usa el nombre del doctor obtenido del backend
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
    if (!isFormValid) {
      setError('All fields are required.');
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
        Id_Doctor: formData.Id_Doctor, // Incluye el ID del doctor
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

  return (
    <Container maxWidth="sm">
      {loading ? (
        <Loading />
      ) : (
        <Card sx={{ borderRadius: 4, boxShadow: 3, mt: 4, p: 2 }}>
          <CardContent>
            <Typography variant="h4" component="h1" gutterBottom align="center">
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
              getOptionLabel={(option) =>
                `${new Date(option.Date_Appointment).toLocaleString()} - ${option.Appointment_status}`
              }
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
          </CardContent>
        </Card>
      )}
    </Container>
  );
};

export default AddPrescription;