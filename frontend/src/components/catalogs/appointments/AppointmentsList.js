import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getAppointments, deleteAppointment } from '../../../services/appointment';

const AppointmentsList = () => {
  const router = useRouter();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getAppointments();
       console.log('Appointments Data:', result); // Verifica los datos aquí
      setAppointments(result);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteAppointment(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting appointment:', error);
    }
  };

  const handleAdd = () => {
    router.push('/catalogs/appointments/add');
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/appointments/edit/${id}`);
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Appointments
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add New Appointment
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
                <TableCell>Doctor</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Time</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
  {appointments.map((appointment) =>{ 
        const appointmentDate = new Date(appointment.Date_Appointment);
        const date = appointmentDate.toLocaleDateString(); // Extrae la fecha
        const time = appointmentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); 
        return(
    
    <TableRow key={appointment._id}>
      <TableCell>
        <IconButton color="primary" onClick={() => handleEdit(appointment._id)} sx={{ mr: 1 }}>
          <EditIcon />
        </IconButton>
        <IconButton color="error" onClick={() => handleDelete(appointment._id)}>
          <DeleteIcon />
        </IconButton>
      </TableCell>
      <TableCell>{appointment.Id_Patient?.userName || 'No Patient Assigned'}</TableCell>
      <TableCell>{appointment.Id_Doctor?.userName || 'No Doctor Assigned'}</TableCell>
      <TableCell>{date}</TableCell> {/* Muestra solo la fecha */}
      <TableCell>{time}</TableCell>
      <TableCell>{appointment.Appointment_status}</TableCell>
    </TableRow>
  );
})}
</TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default AppointmentsList;