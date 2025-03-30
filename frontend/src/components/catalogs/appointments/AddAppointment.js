import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete, MenuItem } from '@mui/material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { addAppointment, getAvailableSlots } from '../../../services/appointment';
import Loading from '../../common/Loading';
import { getPatients, getDoctors } from '../../../services/users';

const AddAppointment = () => {
  const router = useRouter();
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
    fetchAppointments();
  }, []);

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
      const date = formData.Date_Appointment.toISOString().split('T')[0];
      const result = await getAvailableSlots(formData.Id_Doctor, date);

      const currentDate = new Date();
      const isToday = formData.Date_Appointment.toDateString() === currentDate.toDateString();

      // Filtra los horarios disponibles excluyendo los seleccionados previamente y horarios pasados
      const filteredSlots = result.availableSlots.filter((slot) => {
        if (selectedTimes.includes(slot)) return false; // Excluye horarios seleccionados previamente
        if (isToday) {
          const [hour, minute] = slot.split(':').map(Number);
          const slotTime = new Date();
          slotTime.setHours(hour, minute, 0, 0);
          return slotTime > currentDate; // Excluye horarios pasados si es hoy
        }
        return true;
      });

      setAvailableTimes(filteredSlots || []); // Actualiza los horarios disponibles
    } catch (error) {
      console.error('Error fetching available slots:', error);
      setAvailableTimes([]); // Limpia los horarios si hay un error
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
        Date_Appointment: `${formattedDate}T${formData.Time_Appointment}:00`, // Combina fecha y hora
      };

      const appointment = await addAppointment(appointmentData);
      if (appointment) {
        setSelectedTimes([...selectedTimes, formData.Time_Appointment]); // Agrega el horario seleccionado
        setError('');
        await fetchAvailableSlots(); // Actualiza los horarios disponibles
        router.push('/catalogs/appointments'); // Redirige al listado de citas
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

  return (
    <Container maxWidth="sm">
      {loading ? <Loading /> :
        <Box sx={{ mt: 8 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Add New Appointment
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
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
          <DatePicker
            selected={formData.Date_Appointment}
            onChange={(date) => setFormData({ ...formData, Date_Appointment: date })}
            inline
            filterDate={(date) => {
              const day = date.getDay();
              return day !== 0 && day !== 6; // Deshabilita domingos (0) y sábados (6)
            }}
            minDate={new Date()} // Deshabilita días pasados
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
        </Box>
      }
    </Container>
  );
};

export default AddAppointment;