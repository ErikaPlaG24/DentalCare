import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, Alert, Autocomplete } from '@mui/material';
import { getPrescriptionById, updatePrescription } from '../../../services/prescription';
import { getPatients, getDoctors } from '../../../services/users';
import Loading from '../../common/Loading';

const EditPrescription = () => {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    medication: '',
    dosage: '',
    instructions: '',
    date: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchData();
    fetchPatientsAndDoctors();
  }, [id]);

  const fetchData = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await getPrescriptionById(id);
      setFormData(data);
    } catch (error) {
      setError('Error fetching prescription data: ' + error.message);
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
      console.error('Error fetching patients or doctors:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePatientChange = (event, value) => {
    setFormData({ ...formData, patientId: value ? value.id : '' });
  };

  const handleDoctorChange = (event, value) => {
    setFormData({ ...formData, doctorId: value ? value.id : '' });
  };

  useEffect(() => {
    const isValid =
      formData.patientId &&
      formData.doctorId &&
      formData.medication &&
      formData.dosage &&
      formData.instructions;
    setIsFormValid(isValid);
  }, [formData]);

  const validateForm = () => {
    if (!isFormValid) {
      setError('All fields are required.');
      return false;
    }
    setError('');
    return true;
  };

  const handleUpdate = async () => {
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      const response = await updatePrescription(id, formData);
      if (response === 200) {
        setError('');
        router.push('/catalogs/prescriptions');
      } else {
        setError('Error updating prescription.');
      }
    } catch (error) {
      setError('Error updating prescription: ' + error.message);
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
            Edit Prescription
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Autocomplete
            options={patients}
            getOptionLabel={(option) => option.name}
            value={patients.find((patient) => patient.id === formData.patientId) || null}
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
            getOptionLabel={(option) => option.name}
            value={doctors.find((doctor) => doctor.id === formData.doctorId) || null}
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
            label="Medication"
            name="medication"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.medication || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Dosage"
            name="dosage"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.dosage || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Instructions"
            name="instructions"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.instructions || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Date"
            name="date"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.date || ''}
            onChange={handleChange}
            required
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleUpdate}
            disabled={!isFormValid || loading}
            sx={{ mt: 2 }}
          >
            Update
          </Button>
          <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mt: 2, ml: 2 }}>
            Back
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default EditPrescription;