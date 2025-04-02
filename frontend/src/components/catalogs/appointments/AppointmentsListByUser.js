import React, { useEffect, useState, useContext } from 'react';
import { useRouter } from 'next/router';
import { Container, Typography, Button, Grid, Card, CardContent, CardActions, Avatar, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getAppointmentsByPatient, getAppointmentsByDoctor, deleteAppointment } from '../../../services/appointment';
import { AuthContext } from '../../../context/authcontext';

const AppointmentsListByUser = () => {
  const router = useRouter();
  const { user, isAuthenticated } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated && user && user.role) {
      console.log('ID del usuario desde el contexto:', user.id);
      console.log('Rol del usuario desde el contexto:', user.role);
      fetchData(user.id, user.role);
    } else {
      console.error('El usuario no está autenticado o no tiene un rol definido.');
    }
  }, [isAuthenticated, user]);

  if (!isAuthenticated || !user || !user.role) {
    return <Typography>Error: Usuario no autenticado o rol no definido.</Typography>;
  }

  const fetchData = async (userId, role) => {
    setLoading(true);
    try {
      let result = [];
      if (role === 'Patient') {
        result = await getAppointmentsByPatient(userId);
      } else if (role === 'Doctor') {
        result = await getAppointmentsByDoctor(userId);
      } else {
        console.error('Rol no soportado:', role);
      }
      console.log('Citas obtenidas:', result);
      setAppointments(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteAppointment(id);
      if (user) {
        fetchData(user.id, user.role);
      }
    } catch (error) {
      console.error('Error deleting appointment:', error);
    }
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/appointments/edit/${id}`);
  };

  const handleAdd = () => {
    router.push('/catalogs/appointments/addByUser');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mt: 4 }}>
        My Appointments
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add New Appointment
      </Button>
      <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mb: 2, ml: 2 }}>
        Back
      </Button>

      {loading ? (
        <Typography align="center">Loading...</Typography>
      ) : appointments.length === 0 ? (
        <Typography align="center">No appointments available.</Typography>
      ) : (
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {appointments.map((appointment) => {
            const appointmentDate = new Date(appointment.Date_Appointment);
            const date = appointmentDate.toLocaleDateString();
            const time = appointmentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            return (
              <Grid item xs={12} sm={6} md={4} key={appointment._id}>
                <Card sx={{ borderRadius: 4, boxShadow: 3 }}>
                  <CardContent>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item>
                        <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                          {appointment.Id_Patient?.userName?.charAt(0) || '?'}
                        </Avatar>
                      </Grid>
                      <Grid item xs>
                        <Typography variant="h6">{appointment.Id_Patient?.userName || 'No Patient Assigned'}</Typography>
                        <Typography variant="body2" color="textSecondary">
                          Doctor: {appointment.Id_Doctor?.userName || 'No Doctor Assigned'}
                        </Typography>
                      </Grid>
                    </Grid>
                    <Typography variant="body2" color="textSecondary" sx={{ mt: 2 }}>
                      Date: {date || 'Invalid Date'}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Time: {time || 'Invalid Time'}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Status: {appointment.Appointment_status || 'Unknown Status'}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <IconButton color="primary" onClick={() => handleEdit(appointment._id)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(appointment._id)}>
                      <DeleteIcon />
                    </IconButton>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Container>
  );
};

export default AppointmentsListByUser;