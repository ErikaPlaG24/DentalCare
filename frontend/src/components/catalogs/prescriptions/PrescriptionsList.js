import React, { useEffect, useState, useContext } from 'react';
import { useRouter } from 'next/router';
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download'; // Icono para el botón de descarga
import { getPrescriptionsByPatient, getPrescriptionsByDoctor, deletePrescription } from '../../../services/prescription';
import { AuthContext } from '../../../context/authcontext'; // Importa el contexto de autenticación
import jsPDF from 'jspdf'; // Importa jsPDF para generar el PDF

const PrescriptionsList = () => {
  const router = useRouter();
  const { user } = useContext(AuthContext); // Obtén el usuario autenticado desde el contexto
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.id && user.role) {
      fetchData(user.id, user.role); // Llama a la función para obtener las prescripciones según el rol
    } else {
      console.error('User is not authenticated or missing required data');
      router.push('/auth/login'); // Redirige al inicio de sesión si no hay usuario autenticado
    }
  }, [user]);

    const fetchData = async (userId, role) => {
    setLoading(true);
    try {
      let result = [];
      if (role === 'Patient') {
        result = await getPrescriptionsByPatient(userId); // Llama al controlador para pacientes
      } else if (role === 'Doctor') {
        result = await getPrescriptionsByDoctor(userId); // Llama al controlador para doctores
      } else {
        console.error('Unsupported role:', role);
      }
      setPrescriptions(result || []);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        console.warn('No prescriptions found for this user.');
        setPrescriptions([]); // Establece una lista vacía si no hay prescripciones
      } else {
        console.error('Error fetching prescriptions:', error);
      }
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {
    try {
      await deletePrescription(id);
      if (user) {
        fetchData(user.id, user.role); // Recarga las prescripciones del usuario autenticado
      }
    } catch (error) {
      console.error('Error deleting prescription:', error);
    }
  };

  const handleAdd = () => {
    router.push('/catalogs/prescription/add'); // Navega al formulario de creación de prescripciones
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/prescription/edit/${id}`); // Navega al formulario de edición de prescripciones
  };

  const handleBack = () => {
    router.back();
  };

  const generatePDF = (prescription) => {
    const doc = new jsPDF();

    // Título del documento
    doc.setFontSize(18);
    doc.text('Prescription Details', 10, 10);

    // Detalles de la prescripción
    doc.setFontSize(12);
    doc.text(`Patient: ${prescription.Id_Patient?.userName || 'N/A'}`, 10, 30);
    doc.text(`Age: ${prescription.Age}`, 10, 40);
    doc.text(`Doctor: ${prescription.Id_Doctor?.userName || 'N/A'}`, 10, 50);
    doc.text(`Medication: ${prescription.Medicine}`, 10, 60);
    doc.text(`Instructions: ${prescription.Prescription}`, 10, 70);

    // Mostrar la fecha de la cita
    doc.text(
      `Appointment Date: ${
        prescription.Id_Appointment?.Date_Appointment
          ? new Date(prescription.Id_Appointment.Date_Appointment).toLocaleDateString()
          : 'N/A'
      }`,
      10,
      80
    );

    // Guardar el archivo PDF
    doc.save(`Prescription_${prescription.Id_Patient?.userName || 'Unknown'}.pdf`);
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        My Prescriptions
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add New Prescription
      </Button>
      <Button variant="outlined" color="secondary" onClick={() => router.back()} sx={{ mb: 2, ml: 2 }}>
        Back
      </Button>
      {loading ? (
        <Typography>Loading...</Typography>
      ) : prescriptions.length === 0 ? ( // Verifica si no hay prescripciones
        <Typography>No prescriptions available.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Actions</TableCell>
                <TableCell>Patient</TableCell>
                <TableCell>Age</TableCell>
                <TableCell>Doctor</TableCell>
                <TableCell>Medication</TableCell>
                <TableCell>Instructions</TableCell>
                <TableCell>Appointment Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {prescriptions.map((prescription) => (
                <TableRow key={prescription._id}>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleEdit(prescription._id)}
                      sx={{ mr: 1 }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(prescription._id)}
                      sx={{ mr: 1 }}
                    >
                      <DeleteIcon />
                    </IconButton>
                    <IconButton
                      color="success"
                      onClick={() => generatePDF(prescription)} // Llama a la función para generar el PDF
                    >
                      <DownloadIcon />
                    </IconButton>
                  </TableCell>
                  <TableCell>{prescription.Id_Patient?.userName || 'N/A'}</TableCell>
                  <TableCell>{prescription.Age || 'N/A'}</TableCell>
                  <TableCell>{prescription.Id_Doctor?.userName || 'N/A'}</TableCell>
                  <TableCell>{prescription.Medicine || 'N/A'}</TableCell>
                  <TableCell>{prescription.Prescription || 'N/A'}</TableCell>
                  <TableCell>
                    {prescription.Id_Appointment?.Date_Appointment
                      ? `${new Date(prescription.Id_Appointment.Date_Appointment).toLocaleDateString()}`
                      : 'N/A'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default PrescriptionsList;