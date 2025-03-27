import React, { useEffect, useState, useContext, useCallback } from 'react';
import { useRouter } from 'next/router';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { getUserById, updateUser } from '../../services/users';
import Loading from '../../components/common/Loading';
import { GlobalContext } from '../../context/globalcontext';

const EditProfile = ({ userId }) => {
  const router = useRouter();
  const { error, addError, clearError } = useContext(GlobalContext);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const fetchData = useCallback(async (userId) => {
    setLoading(true);
    try {
      const data = await getUserById(userId);
      setFormData(data);
    } catch (error) {
      addError('Error fetching user data: ' + error.message);
    } finally {
      setLoading(false);
    }
  }, [addError]);

  useEffect(() => {
    if (userId) {
      fetchData(userId);
    }
  }, [userId, fetchData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    const isValid = formData.userName && formData.userDisplayName && formData.email;
    setIsFormValid(isValid);
  }, [formData]);

  const validateForm = () => {
    if (!formData.userName || !formData.userDisplayName || !formData.email) {
      addError('All fields are required.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      addError('Invalid email format.');
      return false;
    }
    clearError();
    return true;
  };

  const handleUpdate = async () => {
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      const response = await updateUser(userId, { ...formData });
      if (response === 200) {
        clearError();
        router.push('/profile');
      } else {
        addError('Error updating user.');
      }
    } catch (error) {
      addError('Error updating user: ' + error.message);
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
            Edit Profile
          </Typography>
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
            label="Display Name"
            name="userDisplayName"
            variant="outlined"
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 100 }}
            value={formData.userDisplayName || ''}
            onChange={handleChange}
            required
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
          <Button variant="contained" color="primary" onClick={handleUpdate} disabled={!isFormValid || loading} sx={{ mt: 2 }}>
            Update
          </Button>
          <Button variant="contained" color="secondary" onClick={handleBack} sx={{ mt: 2, ml: 2 }}>
            Back
          </Button>
        </Box>
      }
    </Container>
  );
};

export default EditProfile;