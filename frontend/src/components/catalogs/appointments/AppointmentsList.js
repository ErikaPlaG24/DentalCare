import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Typography, Button, Card, CardContent, CardActions, Grid, Avatar, IconButton } from '@mui/material';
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
      setAppointments(Array.isArray(result) ? result : []); // Asegúrate de que sea un array
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setAppointments([]); // Maneja el error inicializando como un array vacío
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
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mt: 4 }}>
        Appointments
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
            const date = appointmentDate.toLocaleDateString(); // Extrae la fecha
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

export default AppointmentsList;