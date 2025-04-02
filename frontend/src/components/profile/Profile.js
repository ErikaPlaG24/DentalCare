import React, { useState, useEffect, useContext } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Avatar,
  Paper,
  Divider,
  CircularProgress,
  Alert,
  Chip,
  Stack,
  useTheme,
  MenuItem
} from '@mui/material';
import {
  Edit,
  Save,
  ArrowBack,
  Phone,
  Email,
  Person,
  Badge,
  Lock,
  Cake,
  MedicalServices
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import { AuthContext } from '../../context/authcontext';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';

const GradientBox = styled(Box)(({ theme }) => ({
  height: 200,
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-end',
  paddingBottom: 20
}));

const ProfileAvatar = styled(Avatar)({
  width: 140,
  height: 140,
  border: '4px solid white',
  position: 'absolute',
  bottom: -70,
  backgroundColor: '#f5f5f5',
  boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
});

const roleIcons = {
  Doctor: <MedicalServices />,
  Patient: <Person />,
  Admin: <Badge />
};

const Profile = () => {
  const theme = useTheme();
  const router = useRouter();
  const { user } = useContext(AuthContext);
  const token = Cookies.get('token');
  
  const [userData, setUserData] = useState({
    userName: '',
    name: '',
    lastname: '',
    phone: '',
    email: '',
    age: '',
    role: '',
    status: ''
  });

  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user?.id && token) {
      const fetchUserData = async () => {
        try {
          const config = {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          };
          
          const response = await axios.get(`http://localhost:3000/api/users/${user.id}`, config);
          setUserData(response.data);
          setLoading(false);
        } catch (err) {
          setError('Error al cargar los datos del usuario');
          setLoading(false);
          console.error('Error fetching user data:', err);
          if (err.response?.status === 401) {
            router.push('/login'); // Redirige si el token no es válido
          }
        }
      };
      fetchUserData();
    } else {
      setLoading(false);
    }
  }, [user, token, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!token) {
      setError('No se encontró el token de autenticación');
      return;
    }

    setSaving(true);
    try {
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      await axios.put(`http://localhost:3000/api/users/${user.id}`, userData, config);
      setEditMode(false);
      setError(null);
    } catch (err) {
      setError('Error al guardar los cambios');
      console.error('Error saving user data:', err);
      if (err.response?.status === 401) {
        router.push('/login');
      }
    } finally {
      setSaving(false);
    }
  };

  if (!user || !token) {
    return (
      <Container maxWidth="md" sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <Alert severity="error">
          No se pudo cargar la información del usuario. Por favor inicie sesión.
        </Alert>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={0} sx={{ 
        borderRadius: 4, 
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
      }}>
        <GradientBox>
          <ProfileAvatar>
            {userData.name?.charAt(0)}{userData.lastname?.charAt(0)}
          </ProfileAvatar>
        </GradientBox>

        <Box sx={{ p: 4, pt: 10 }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            mb: 4 
          }}>
            <Box>
              <Typography variant="h4" component="h1" sx={{ 
                fontWeight: 700, 
                color: '#333',
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                {userData.name} {userData.lastname}
                <Chip 
                  icon={roleIcons[userData.role] || <Person />}
                  label={userData.role}
                  size="small"
                  sx={{ 
                    backgroundColor: theme.palette.secondary.main, 
                    color: 'white',
                    fontSize: '0.7rem',
                    height: 24,
                    '& .MuiChip-icon': {
                      color: 'white',
                      fontSize: '0.9rem'
                    }
                  }} 
                />
              </Typography>
              <Typography variant="subtitle1" sx={{ color: theme.palette.primary.main }}>
                @{userData.userName}
              </Typography>
            </Box>
            
            {editMode ? (
              <Stack direction="row" spacing={2}>
                <Button
                  variant="contained"
                  startIcon={<Save />}
                  onClick={handleSave}
                  disabled={saving}
                  sx={{
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    color: 'white',
                    '&:hover': {
                      opacity: 0.9
                    }
                  }}
                >
                  {saving ? <CircularProgress size={24} color="inherit" /> : 'Guardar'}
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => setEditMode(false)}
                  sx={{ 
                    borderColor: theme.palette.primary.main, 
                    color: theme.palette.primary.main,
                    '&:hover': {
                      borderColor: theme.palette.secondary.main
                    }
                  }}
                >
                  Cancelar
                </Button>
              </Stack>
            ) : (
              <Button
                variant="outlined"
                startIcon={<Edit />}
                onClick={() => setEditMode(true)}
                sx={{ 
                  borderColor: theme.palette.primary.main, 
                  color: theme.palette.primary.main,
                  '&:hover': { 
                    backgroundColor: 'rgba(168, 230, 207, 0.04)',
                    borderColor: theme.palette.secondary.main
                  }
                }}
              >
                Editar perfil
              </Button>
            )}
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          <Divider sx={{ my: 3 }} />

          <Box sx={{ 
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 3
          }}>
            <Box>
              <Typography variant="h6" sx={{ 
                mb: 2, 
                color: theme.palette.secondary.main,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <Person fontSize="small" /> Información básica
              </Typography>

              <Stack spacing={2}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Badge sx={{ mr: 2, color: theme.palette.primary.main }} />
                  {editMode ? (
                    <TextField
                      name="userName"
                      label="Nombre de usuario"
                      fullWidth
                      size="small"
                      value={userData.userName}
                      onChange={handleChange}
                    />
                  ) : (
                    <Typography>@{userData.userName}</Typography>
                  )}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Person sx={{ mr: 2, color: theme.palette.primary.main }} />
                  {editMode ? (
                    <TextField
                      name="name"
                      label="Nombre"
                      fullWidth
                      size="small"
                      value={userData.name}
                      onChange={handleChange}
                    />
                  ) : (
                    <Typography>{userData.name}</Typography>
                  )}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Person sx={{ mr: 2, color: theme.palette.primary.main }} />
                  {editMode ? (
                    <TextField
                      name="lastname"
                      label="Apellido"
                      fullWidth
                      size="small"
                      value={userData.lastname}
                      onChange={handleChange}
                    />
                  ) : (
                    <Typography>{userData.lastname}</Typography>
                  )}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Cake sx={{ mr: 2, color: theme.palette.primary.main }} />
                  {editMode ? (
                    <TextField
                      name="age"
                      label="Edad"
                      type="number"
                      fullWidth
                      size="small"
                      value={userData.age}
                      onChange={handleChange}
                    />
                  ) : (
                    <Typography>{userData.age} años</Typography>
                  )}
                </Box>
              </Stack>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ 
                mb: 2, 
                color: theme.palette.secondary.main,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <Badge fontSize="small" /> Contacto
              </Typography>

              <Stack spacing={2}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Email sx={{ mr: 2, color: theme.palette.primary.main }} />
                  {editMode ? (
                    <TextField
                      name="email"
                      label="Email"
                      type="email"
                      fullWidth
                      size="small"
                      value={userData.email}
                      onChange={handleChange}
                    />
                  ) : (
                    <Typography>{userData.email}</Typography>
                  )}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Phone sx={{ mr: 2, color: theme.palette.primary.main }} />
                  {editMode ? (
                    <TextField
                      name="phone"
                      label="Teléfono"
                      fullWidth
                      size="small"
                      value={userData.phone}
                      onChange={handleChange}
                    />
                  ) : (
                    <Typography>{userData.phone}</Typography>
                  )}
                </Box>

                {editMode && (
                  <>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Lock sx={{ mr: 2, color: theme.palette.primary.main }} />
                      <TextField
                        name="password"
                        label="Nueva contraseña"
                        type="password"
                        fullWidth
                        size="small"
                        placeholder="Dejar en blanco para no cambiar"
                      />
                    </Box>                
                  </>
                )}
              </Stack>
            </Box>
          </Box>

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'flex-end', 
            mt: 4,
            pt: 2,
            borderTop: '1px solid #f0f0f0'
          }}>
            <Button
              variant="text"
              startIcon={<ArrowBack />}
              onClick={() => router.back()}
              sx={{ color: theme.palette.primary.main }}
            >
              Volver
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default Profile;