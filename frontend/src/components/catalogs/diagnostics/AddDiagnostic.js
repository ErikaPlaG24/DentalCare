import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { addDiagnostic } from '../../../services/diagnostic';
import Loading from '../../common/Loading';
import { getPatients, getDoctors } from '../../../services/users';

const AddDiagnostics = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    Id_Patient: '',
    id_Doctor: '',
    Id_Prescription: '',
    Id_Appointment: '',
    date: '',
    symptoms: '',
    remarks: '',
    diagnostic: '',
    treatment: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const patientsResult = await getPatients();
      const doctorsResult = await getDoctors();
      setPatients(patientsResult);
      setDoctors(doctorsResult);
    } catch (error) {
      console.error('Error fetching data:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Error al obtener los datos.');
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
    setFormData({ ...formData, id_Doctor: value ? value._id : '' });
  };

  const validateForm = () => {
    const { Id_Patient, id_Doctor, date, symptoms, diagnostic, treatment } = formData;

    if (!Id_Patient || !id_Doctor || !date || !symptoms || !diagnostic || !treatment) {
      setError('Todos los campos requeridos deben ser completados.');
      return false;
    }

    if (isNaN(Date.parse(date))) {
      setError('La fecha no es válida.');
      return false;
    }

    setError('');
    return true;
  };

  const handleAdd = async () => {
    if (!validateForm()) {
      return;
    }

    const formattedData = {
      ...formData,
      date: new Date(formData.date).toISOString().split('T')[0], // Formato ISO8601
    };

    console.log('Datos enviados al backend:', formattedData); // Depuración

    setLoading(true);
    try {
      const diagnostic = await addDiagnostic(formattedData);
      if (diagnostic) {
        setError('');
        alert('Diagnóstico creado exitosamente');
        router.push('/catalogs/diagnostics');
      }
    } catch (error) {
      console.error('Error adding diagnostic:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Error al agregar el diagnóstico.');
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
            Add New Diagnostic
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Autocomplete
            options={patients}
            getOptionLabel={(option) => option.userName || 'Unknown'}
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
            getOptionLabel={(option) => option.userName || 'Unknown'}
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
          <TextField
            label="Prescription ID"
            name="Id_Prescription"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Id_Prescription}
            onChange={handleChange}
          />
          <TextField
            label="Appointment ID"
            name="Id_Appointment"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Id_Appointment}
            onChange={handleChange}
          />
          <TextField
            label="Date"
            name="date"
            type="date"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.date}
            onChange={handleChange}
            InputLabelProps={{
              shrink: true,
            }}
            required
          />
          <TextField
            label="Symptoms"
            name="symptoms"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.symptoms}
            onChange={handleChange}
            required
          />
          <TextField
            label="Remarks"
            name="remarks"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.remarks}
            onChange={handleChange}
          />
          <TextField
            label="Diagnostic"
            name="diagnostic"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.diagnostic}
            onChange={handleChange}
            required
          />
          <TextField
            label="Treatment"
            name="treatment"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.treatment}
            onChange={handleChange}
            required
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleAdd}
            disabled={loading}
            sx={{ mt: 2 }}
          >
            Add
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={handleBack}
            sx={{ mt: 2, ml: 2 }}
          >
            Back
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default AddDiagnostics;