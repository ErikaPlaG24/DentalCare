import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { getDiagnosticById, updateDiagnostic } from '../../../services/diagnostic';
import { getPatients, getDoctors } from '../../../services/users';
import Loading from '../../common/Loading';

const EditDiagnostic = () => {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    Id_Patient: '',
    id_Doctor: '',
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
    if (id) {
      fetchPatientsAndDoctors();
      fetchDiagnosticData();
    }
  }, [id]);

  const fetchPatientsAndDoctors = async () => {
    try {
      const patientsResult = await getPatients();
      const doctorsResult = await getDoctors();
      setPatients(Array.isArray(patientsResult) ? patientsResult : []);
      setDoctors(Array.isArray(doctorsResult) ? doctorsResult : []);
    } catch (error) {
      console.error('Error fetching patients or doctors:', error);
      setError('Error fetching patients or doctors.');
    }
  };

  const fetchDiagnosticData = async () => {
    setLoading(true);
    try {
      const data = await getDiagnosticById(id);
      if (data) {
        setFormData({
          Id_Patient: data.Id_Patient || '',
          id_Doctor: data.id_Doctor || '',
          date: data.date ? data.date.split('T')[0] : '', // Asegura que la fecha esté en formato YYYY-MM-DD
          symptoms: data.symptoms || '',
          remarks: data.remarks || '',
          diagnostic: data.diagnostic || '',
          treatment: data.treatment || '',
        });
      }
    } catch (error) {
      console.error('Error fetching diagnostic data:', error);
      setError('Error fetching diagnostic data.');
    } finally {
      setLoading(false);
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
      setError('All fields are required.');
      return false;
    }

    if (isNaN(Date.parse(date))) {
      setError('The date is not valid.');
      return false;
    }

    setError('');
    return true;
  };

  const handleUpdate = async () => {
    if (!validateForm()) {
      return;
    }

    const formattedData = {
      ...formData,
      date: new Date(formData.date).toISOString().split('T')[0],
    };

    setLoading(true);
    try {
      const response = await updateDiagnostic(formattedData);
      if (response.status === 200) {
        setError('');
        router.push('/catalogs/diagnostics');
      } else {
        setError('Error updating diagnostic.');
      }
    } catch (error) {
      console.error('Error updating diagnostic:', error);
      setError(error.response?.data?.message || 'Error updating diagnostic.');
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
            Edit Diagnostic
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Autocomplete
            options={patients}
            getOptionLabel={(option) => option.userName || 'Unknown'}
            value={patients.find((patient) => patient._id === formData.Id_Patient) || null}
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
            value={doctors.find((doctor) => doctor._id === formData.id_Doctor) || null}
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
            label="Date"
            name="date"
            type="date"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.date || ''}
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
            value={formData.symptoms || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Remarks"
            name="remarks"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.remarks || ''}
            onChange={handleChange}
          />
          <TextField
            label="Diagnostic"
            name="diagnostic"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.diagnostic || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Treatment"
            name="treatment"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.treatment || ''}
            onChange={handleChange}
            required
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleUpdate}
            disabled={loading}
            sx={{ mt: 2 }}
          >
            Update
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

export default EditDiagnostic;