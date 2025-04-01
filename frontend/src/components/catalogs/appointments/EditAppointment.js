import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete, MenuItem } from '@mui/material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { getAppointmentById, updateAppointment, getAvailableSlots } from '../../../services/appointment';
import Loading from '../../common/Loading';
import { getPatients, getDoctors } from '../../../services/users';

const EditAppointment = () => {
  const router = useRouter();
  const { id } = router.query;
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

    useEffect(() => {
    if (router.isReady && id) {
      fetchAppointmentData();
      fetchPatientsAndDoctors();
    } else if (!router.isReady) {
      console.log('Esperando a que router.query esté listo...');
    } else {
      console.warn('El ID no está disponible en router.query.');
    }
  }, [router.isReady, id]);

  useEffect(() => {
    if (formData.Id_Doctor && formData.Date_Appointment) {
      fetchAvailableSlots();
    }
  }, [formData.Id_Doctor, formData.Date_Appointment]);

  const fetchAppointmentData = async () => {
    if (!id) {
      setError('El ID de la cita no está disponible.');
      console.error('El ID de la cita es undefined.');
      return;
    }

    setLoading(true);
    try {
      console.log('ID enviado al backend:', id); // Inspecciona el ID
      const data = await getAppointmentById(id);
      const [date, time] = data.Date_Appointment.split('T');
      setFormData({
        ...data,
        Date_Appointment: new Date(date),
        Time_Appointment: time.slice(0, 5), // Extrae la hora en formato HH:mm
      });
    } catch (error) {
      console.error('Error al obtener los datos de la cita:', error.response?.data || error.message);
      setError('Error al obtener los datos de la cita: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const fetchPatientsAndDoctors = async () => {
    try {
      const patientsResult = await getPatients();
      const doctorsResult = await getDoctors();
      setPatients(patientsResult);
      setDoctors(doctorsResult);
    } catch (error) {
      console.error('Error al obtener pacientes o doctores:', error);
    }
  };

  const fetchAvailableSlots = async () => {
    try {
      const date = formData.Date_Appointment.toISOString().split('T')[0];
      const result = await getAvailableSlots(formData.Id_Doctor, date);

      const currentDate = new Date();
      const isToday = formData.Date_Appointment.toDateString() === currentDate.toDateString();

      // Filtra los horarios disponibles excluyendo horarios pasados si es hoy
      const filteredSlots = result.availableSlots.filter((slot) => {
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
      console.error('Error al obtener horarios disponibles:', error);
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
      setError('Todos los campos son obligatorios.');
      return false;
    }
    if (!availableTimes.includes(formData.Time_Appointment)) {
      setError('El horario seleccionado no está disponible.');
      return false;
    }
    setError('');
    return true;
  };

    const handleUpdate = async () => {
    if (!id) {
      setError('El ID de la cita no está disponible.');
      console.error('El ID de la cita es undefined.');
      return;
    }
  
    if (!validateForm()) {
      return;
    }
  
    setLoading(true);
    try {
      const formattedDate = formData.Date_Appointment.toISOString().split('T')[0];
      const updatedData = {
        ...formData,
        Date_Appointment: `${formattedDate}T${formData.Time_Appointment}:00`, // Combina fecha y hora
      };
  
      console.log('Actualizando cita:', updatedData);
  
      const updatedAppointment = await updateAppointment(id, updatedData); // Pasa el `id` como parámetro
      if (updatedAppointment) {
        setError('');
        router.push('/assistent'); // Redirige a la lista de citas
      } else {
        setError('Error al actualizar la cita.');
      }
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setError('El horario seleccionado ya está ocupado.');
      } else {
        setError('Error al actualizar la cita: ' + error.message);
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
      {loading ? (
        <Loading />
      ) : (
        <Box sx={{ mt: 8 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Editar Cita
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Autocomplete
            options={patients}
            getOptionLabel={(option) => option.userName}
            value={patients.find((patient) => patient._id === formData.Id_Patient) || null}
            onChange={handlePatientChange}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Paciente"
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
            value={doctors.find((doctor) => doctor._id === formData.Id_Doctor) || null}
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
            label="Horario"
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
              <MenuItem disabled>No hay horarios disponibles</MenuItem>
            )}
          </TextField>
          <TextField
            label="Comentarios"
            name="Comments"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Comments || ''}
            onChange={handleChange}
          />
          <Button variant="contained" color="primary" onClick={handleUpdate} disabled={loading} sx={{ mt: 2 }}>
            Actualizar
          </Button>
          <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mt: 2, ml: 2 }}>
            Regresar
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default EditAppointment;