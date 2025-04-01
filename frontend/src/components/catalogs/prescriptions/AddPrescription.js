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
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    Patient: '',
    Id_Patient: '',
    Age: '',
    Medicine: '',
    Prescription: '',
    Id_Appointment: '',
    Id_Doctor: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [doctorName, setDoctorName] = useState('');

  useEffect(() => {
    if (!user || !user.id || user.role !== 'Doctor') {
      console.error('User is not authenticated or not authorized');
      router.push('/auth/login');
    } else {
      setFormData((prev) => ({ ...prev, Id_Doctor: user.id }));
      fetchDoctorName(user.id);
    }
  }, [user]);

  const fetchDoctorName = async (doctorId) => {
    try {
      const doctor = await getUserById(doctorId);
      setDoctorName(doctor.userName || 'N/A');
    } catch (error) {
      console.error('Error fetching doctor name:', error);
      setDoctorName('N/A');
    }
  };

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

  const generatePDF = (prescription) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Prescription Details', 10, 10);
    doc.setFontSize(12);
    doc.text(`Patient: ${prescription.Patient}`, 10, 30);
    doc.text(`Age: ${prescription.Age}`, 10, 40);
    doc.text(`Doctor: ${doctorName}`, 10, 50);
    doc.text(`Medication: ${prescription.Medicine}`, 10, 60);
    doc.text(`Instructions: ${prescription.Prescription}`, 10, 70);
    doc.text(`Appointment Date: ${prescription.AppointmentDate ? new Date(prescription.AppointmentDate).toLocaleDateString() : 'N/A'}`, 10, 80);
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
        ...formData,
        Age: Number(formData.Age),
      };
      const response = await addPrescription(payload);

      if (response.status === 200 || response.status === 201) {
        setError('');
        const prescriptionWithAppointment = {
          ...payload,
          AppointmentDate: appointments.find((appointment) => appointment._id === formData.Id_Appointment)?.Date_Appointment,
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
      {loading ? <Loading /> : (
        <Box sx={{ mt: 8 }}>
          <Typography variant="h4" gutterBottom>Add New Prescription</Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Button variant="contained" color="success" onClick={handleAdd} disabled={!isFormValid || loading} sx={{ mt: 2 }}>Add</Button>
        </Box>
      )}
    </Container>
  );
};

export default AddPrescription;
