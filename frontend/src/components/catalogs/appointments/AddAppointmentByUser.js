import React, { useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete, MenuItem, Card, CardContent } from '@mui/material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { addAppointment, getAvailableSlots } from '../../../services/appointment';
import Loading from '../../common/Loading';
import { getPatients, getDoctors } from '../../../services/users';
import { AuthContext } from '../../../context/authcontext'; // Importa el contexto de autenticación

const AddAppointmentByUser = () => {
  const router = useRouter();
  const { user } = useContext(AuthContext); // Obtén el usuario desde el contexto
  const [formData, setFormData] = useState({
    Id_Patient: '',
    Id_Doctor: '',
    Date_Appointment: null,
    Time_Appointment: '',
    Appointment_status: 'pendiente',
    Comments: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [availableTimes, setAvailableTimes] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);

  useEffect(() => {
    // Verifica si el usuario está definido antes de acceder a sus propiedades
    if (user && user.role) {
      if (user.role === 'Patient') {
        setFormData((prev) => ({ ...prev, Id_Patient: user.id }));
      } else if (user.role === 'Doctor') {
        setFormData((prev) => ({ ...prev, Id_Doctor: user.id }));
      }
    } else {
      console.warn('Usuario o rol no definido. Esperando...');
    }
    fetchAppointments();
  }, [user]);

  useEffect(() => {
    if (formData.Id_Doctor && formData.Date_Appointment) {
      fetchAvailableSlots();
    }
  }, [formData.Id_Doctor, formData.Date_Appointment]);

  const fetchAppointments = async () => {
    try {
      const patientsResult = await getPatients();
      const doctorsResult = await getDoctors();
      setPatients(patientsResult);
      setDoctors(doctorsResult);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const fetchAvailableSlots = async () => {
    try {
      if (!formData.Date_Appointment || !formData.Id_Doctor) {
        console.warn('Fecha o doctor no definidos. No se puede buscar horarios disponibles.');
        return;
      }

      const date = formData.Date_Appointment.toISOString().split('T')[0];
      const result = await getAvailableSlots(formData.Id_Doctor, date);

      const currentDate = new Date();
      const isToday = formData.Date_Appointment.toDateString() === currentDate.toDateString();

      const filteredSlots = result.availableSlots.filter((slot) => {
        if (selectedTimes.includes(slot)) return false;
        if (isToday) {
          const [hour, minute] = slot.split(':').map(Number);
          const slotTime = new Date();
          slotTime.setHours(hour, minute, 0, 0);
          return slotTime > currentDate;
        }
        return true;
      });

      setAvailableTimes(filteredSlots || []);
    } catch (error) {
      console.error('Error fetching available slots:', error);
      setAvailableTimes([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePatientChange = (event, value) => {
    setFormData({ ...formData, Id_Patient: value ? value._id : '' });
  };

  const handleDoctorChange = (event, value) => {
    setFormData({ ...formData, Id_Doctor: value ? value._id : '' });
  };

  const validateForm = () => {
    if (!formData.Id_Patient || !formData.Id_Doctor || !formData.Date_Appointment || !formData.Time_Appointment) {
      setError('All fields are required.');
      return false;
    }
    setError('');
    return true;
  };

  const handleAdd = async () => {
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      const formattedDate = formData.Date_Appointment.toISOString().split('T')[0];
      const appointmentData = {
        ...formData,
        Date_Appointment: `${formattedDate}T${formData.Time_Appointment}:00`,
      };

      const appointment = await addAppointment(appointmentData);
      if (appointment) {
        setSelectedTimes([...selectedTimes, formData.Time_Appointment]);
        setError('');
        await fetchAvailableSlots();
        router.push('/catalogs/appointments');
      } else {
        setError('Error adding appointment.');
      }
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setError('The selected time slot is already occupied.');
      } else {
        setError('Error adding appointment: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  if (!user) {
    return (
      <Container maxWidth="sm">
        <Typography variant="h6">Loading user data...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      {loading ? (
        <Loading />
      ) : (
        <Card sx={{ borderRadius: 4, boxShadow: 3, mt: 4, p: 2 }}>
          <CardContent>
            <Typography variant="h4" component="h1" gutterBottom align="center">
              Add New Appointment
            </Typography>
            {error && <Alert severity="error">{error}</Alert>}
            {user.role !== 'Patient' && (
              <Autocomplete
                options={patients}
                getOptionLabel={(option) => option.userName}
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
            )}
            {user.role !== 'Doctor' && (
              <Autocomplete
                options={doctors}
                getOptionLabel={(option) => option.userName}
                onChange={handleDoctorChange}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Doctor"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    required
                  />
                )}
              />
            )}
            <DatePicker
              selected={formData.Date_Appointment}
              onChange={(date) => setFormData({ ...formData, Date_Appointment: date })}
              inline
              filterDate={(date) => {
                const day = date.getDay();
                return day !== 0 && day !== 6;
              }}
              minDate={new Date()}
            />
            <TextField
              label="Time"
              name="Time_Appointment"
              select
              variant="outlined"
              fullWidth
              margin="normal"
              value={formData.Time_Appointment || ''}
              onChange={(e) => setFormData({ ...formData, Time_Appointment: e.target.value })}
              required
            >
              {availableTimes.length > 0 ? (
                availableTimes.map((time) => (
                  <MenuItem key={time} value={time}>
                    {time}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled>No available times</MenuItem>
              )}
            </TextField>
            <TextField
              label="Comments"
              name="Comments"
              variant="outlined"
              fullWidth
              margin="normal"
              value={formData.Comments}
              onChange={handleChange}
            />
            <Button variant="contained" color="primary" onClick={handleAdd} disabled={loading} sx={{ mt: 2 }}>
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

export default AddAppointmentByUser;