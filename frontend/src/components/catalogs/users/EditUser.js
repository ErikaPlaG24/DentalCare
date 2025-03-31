import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box, MenuItem, Alert } from '@mui/material';
import { getUserById, updateUser } from '../../../services/users';
import Loading from '../../common/Loading';

const roleMapping = {
  Admin: 'Admin',
  Doctor: 'Doctor',
  Assistent: 'Assistent',
  Patient: 'Patient',
};

const statusOptions = ['active', 'inactive'];

const EditUser = () => {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    userName: '',
    name: '',
    lastname: '',
    phone: '',
    email: '',
    age: '',
    role: '',
    status: 'active',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserData();
  }, [id]);

  const fetchUserData = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('token'); // Obtén el token del almacenamiento local
      const data = await getUserById(id, token); // Llama al servicio para obtener los datos del usuario
      setFormData({
        ...data,
        id: data._id, // Asegúrate de incluir el ID del usuario si es necesario
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
      setError('Error fetching user data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    if (!formData.userName || !formData.name || !formData.email || !formData.role || !formData.status) {
      setError('All fields are required.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Invalid email format.');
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
      const token = localStorage.getItem('token'); // Obtén el token del almacenamiento local
      const updatedData = { ...formData };
      console.log('Updating User:', updatedData); // Depuración
      const updatedUser = await updateUser(updatedData, token); // Llama al servicio para actualizar el usuario
      if (updatedUser) {
        setError('');
        router.push('/catalogs/users');
      } else {
        setError('Error updating user.');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      setError('Error updating user: ' + error.message);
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
            Edit User
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Username"
            name="userName"
            variant="outlined"
            fullWidth
            margin="normal"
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
            value={formData.name || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Lastname"
            name="lastname"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.lastname || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Phone"
            name="phone"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.phone || ''}
            onChange={handleChange}
            required
          />
          <TextField
            label="Email"
            name="email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.email || ''}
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
            select
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.status || ''}
            onChange={handleChange}
            required
          >
            {statusOptions.map((status) => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </TextField>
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

export default EditUser;