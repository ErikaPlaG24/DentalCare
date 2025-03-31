import React, { useEffect, useState } from 'react';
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
import { getPrescriptions, deletePrescription } from '../../../services/prescription';
import { getUserById } from '../../../services/users';
import jsPDF from 'jspdf'; // Importa jsPDF para generar el PDF
import { getAppointmentById } from '../../../services/appointment'; // Asegúrate de tener esta función en tu servicio

const PrescriptionsList = () => {
  const router = useRouter();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState({}); // Almacena los detalles de los doctores

  useEffect(() => {
    fetchData();
  }, []);

        
    
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await getPrescriptions();
        const prescriptionsArray = Array.isArray(result) ? result : result.prescriptions || [];
        
        // Obtener detalles de las citas
        const updatedPrescriptions = await Promise.all(
          prescriptionsArray.map(async (prescription) => {
            if (prescription.Id_Appointment) {
              const appointment = await getAppointmentById(prescription.Id_Appointment);
              return { ...prescription, Appointment: appointment };
            }
            return prescription;
          })
        );
    
        setPrescriptions(updatedPrescriptions);
    
        // Obtener detalles de los doctores
        const doctorDetails = {};
        for (const prescription of updatedPrescriptions) {
          if (prescription.Id_Doctor && !doctorDetails[prescription.Id_Doctor]) {
            const doctor = await getUserById(prescription.Id_Doctor);
            doctorDetails[prescription.Id_Doctor] = doctor.userName || 'N/A';
          }
        }
        setDoctors(doctorDetails);
      } catch (error) {
        console.error('Error fetching prescriptions or doctors:', error);
      } finally {
        setLoading(false);
      }
    };
  const handleDelete = async (id) => {
    try {
      await deletePrescription(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting prescription:', error);
    }
  };

  const handleAdd = () => {
    router.push('/catalogs/prescription/add');
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/prescription/edit/${id}`);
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
    doc.text(`Patient: ${prescription.Patient}`, 10, 30);
    doc.text(`Age: ${prescription.Age}`, 10, 40);
    doc.text(`Doctor: ${doctors[prescription.Id_Doctor] || 'N/A'}`, 10, 50);
    doc.text(`Medication: ${prescription.Medicine}`, 10, 60);
    doc.text(`Instructions: ${prescription.Prescription}`, 10, 70);

    // Mostrar la fecha de la cita
    doc.text(
      `Appointment Date: ${
        prescription.Appointment?.Date_Appointment
          ? new Date(prescription.Appointment.Date_Appointment).toLocaleDateString()
          : 'N/A'
      }`,
      10,
      80
    );

    // Guardar el archivo PDF
    doc.save(`Prescription_${prescription.Patient}.pdf`);
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Prescriptions
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add New Prescription
      </Button>
      <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mb: 2, ml: 2 }}>
        Back
      </Button>
      {loading ? (
        <Typography>Loading...</Typography>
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
                  <TableCell>{prescription.Patient || 'N/A'}</TableCell>
                  <TableCell>{prescription.Age || 'N/A'}</TableCell>
                  <TableCell>{doctors[prescription.Id_Doctor] || 'N/A'}</TableCell>
                  <TableCell>{prescription.Medicine || 'N/A'}</TableCell>
                  <TableCell>{prescription.Prescription || 'N/A'}</TableCell>
                  <TableCell>
  {prescription.Appointment?.Date_Appointment
    ? `${new Date(prescription.Appointment.Date_Appointment).toLocaleDateString()}`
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