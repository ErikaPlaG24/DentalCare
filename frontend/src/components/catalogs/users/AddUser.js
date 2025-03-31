import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, MenuItem, Alert } from '@mui/material';
import { addUser } from '../../../services/users';
import Loading from '../../common/Loading';

const roleMapping = {
  Admin: 'Admin',
  Doctor: 'Doctor',
  Assistent: 'Assistent',
  Patient: 'Patient',
};

const AddUser = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    userName: '',
    name: '',
    lastname: '',
    phone: '',
    email: '',
    password: '',
    age: '',
    role: '',
    status: 'active', // Valor predeterminado para el campo status
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value }); // No se convierte `role` a número
  };

  useEffect(() => {
    const isValid =
      formData.userName &&
      formData.email &&
      formData.password &&
      formData.role !== '';
    setIsFormValid(isValid);
  }, [formData]);

  const validateForm = () => {
    // Verificar campos obligatorios
    if (!formData.userName || !formData.email || !formData.password || formData.role === '') {
      setError('Todos los campos son obligatorios.');
      return false;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Formato de email inválido.');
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
      console.log('Datos enviados al backend:', formData); // Depuración
      const response = await addUser({ ...formData });
      if (response) {
        setError('');
        router.push('/catalogs/users');
      } else {
        setError('Error al agregar el usuario.');
      }
    } catch (error) {
      console.error('Error al agregar usuario:', error); // Depuración
      setError('Error al agregar usuario: ' + error.message);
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
            Add New User
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Username"
            name="userName"
            variant="outlined"
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 100 }}
            value={formData.userName || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Name"
            name="name"
            variant="outlined"
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 100 }}
            value={formData.name || ''}
            onChange={handleChange}
          />
          <TextField
            label="Lastname"
            name="lastname"
            variant="outlined"
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 100 }}
            value={formData.lastname || ''}
            onChange={handleChange}
          />
          <TextField
            label="Phone"
            name="phone"
            variant="outlined"
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 15 }}
            value={formData.phone || ''}
            onChange={handleChange}
          />
          <TextField
            label="Email"
            name="email"
            variant="outlined"
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 100 }}
            value={formData.email || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 100 }}
            value={formData.password || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Age"
            name="age"
            type="number"
            variant="outlined"
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 3 }}
            value={formData.age || ''}
            onChange={handleChange}
          />
          <TextField
            label="Role"
            name="role"
            select
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.role || ''}
            onChange={handleChange}
            required
          >
            {Object.entries(roleMapping).map(([key, value]) => (
              <MenuItem key={key} value={key}>
                {value}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Status"
            name="status"
            variant="outlined"
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 50 }}
            value={formData.status || ''}
            onChange={handleChange}
            disabled
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleAdd}
            disabled={!isFormValid || loading}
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

export default AddUser;