import React, { useEffect, useState, useContext } from 'react';
import { useRouter } from 'next/router';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getAppointmentsByPatient, getAppointmentsByDoctor, deleteAppointment } from '../../../services/appointment'; // Importa los controladores específicos
import { AuthContext } from '../../../context/authcontext'; // Importa el contexto de autenticación

const AppointmentsListByUser = () => {
  const router = useRouter();
  const { user, isAuthenticated } = useContext(AuthContext); // Obtén el usuario y el estado de autenticación desde el contexto
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
    if (isAuthenticated && user && user.role) {
      console.log('ID del usuario desde el contexto:', user.id); // Depuración
      console.log('Rol del usuario desde el contexto:', user.role); // Depuración
      fetchData(user.id, user.role);
    } else {
      console.error('El usuario no está autenticado o no tiene un rol definido.');
    }
  }, [isAuthenticated, user]);
  
  if (!isAuthenticated || !user) {
    return <Typography>Loading...</Typography>; // Muestra un mensaje de carga
  }

  const fetchData = async (userId, role) => {
    setLoading(true);
    try {
      let result = [];
      if (role === 'Patient') {
        result = await getAppointmentsByPatient(userId); // Llama al controlador para pacientes
      } else if (role === 'Doctor') {
        result = await getAppointmentsByDoctor(userId); // Llama al controlador para doctores
      } else {
        console.error('Rol no soportado:', role);
      }
      console.log('Citas obtenidas:', result); // Depuración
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
      if (user) {
        fetchData(user.id, user.role); // Recarga las citas del usuario autenticado
      }
    } catch (error) {
      console.error('Error deleting appointment:', error);
    }
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/appointments/edit/${id}`); // Navega al componente de edición con el ID de la cita
  };

  const handleAdd = () => {
    router.push('/catalogs/appointments/addByUser'); // Navega al formulario de creación de citas
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        My Appointments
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
              {appointments.map((appointment) => {
                const appointmentDate = new Date(appointment.Date_Appointment);
                const date = appointmentDate.toLocaleDateString(); // Extrae la fecha
                const time = appointmentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                return (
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

export default AppointmentsListByUser;