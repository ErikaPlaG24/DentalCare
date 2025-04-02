import React, { useContext } from 'react'; // Importa useContext
import { AppBar, Toolbar, Typography, Button, Box, IconButton } from '@mui/material';
import { useRouter } from 'next/router';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { AuthContext } from '../../context/authcontext'; // Importa el contexto de autenticación

const PatientNavbar = () => {
  const { logout } = useContext(AuthContext); // Accede a la función logout desde el contexto
  const router = useRouter();

  // Función para manejar el cierre de sesión
  const handleLogout = () => {
    logout(); // Llama a la función logout del contexto
    router.push('/auth/login'); // Redirige a la página de inicio de sesión
  };

  // Función para ir al perfil
  const goToProfile = () => {
    router.push('/profile'); // Redirige a la página de perfil
  };

  return (
    <AppBar position="static">
      <Toolbar>
        {/* Logo y título */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <img
            src="/logo.png"
            alt="DentalCare Logo"
            style={{ width: '50px', height: '50px', marginRight: '10px' }}
          />
          <Typography variant="h6">
            DentalCare Patient
          </Typography>
        </Box>

        {/* Botones de navegación */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, marginLeft: 'auto' }}>
          {/* Botón de Perfil */}
          <IconButton 
            color="inherit" 
            onClick={goToProfile}
            sx={{ 
              marginRight: 2,
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              }
            }}
          >
            <AccountCircleIcon fontSize="large" />
          </IconButton>

          <Button variant="contained" color="primary" href="/catalogs/prescription/indexPatient">
            Prescriptions
          </Button>

          <Button variant="contained" color="primary" href="/patient" sx={{ mr: 2 }}>
            My Appointments
          </Button>

          {/* Botón de Cerrar Sesión */}
          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<ExitToAppIcon />}
            onClick={handleLogout} 
          >
            Cerrar Sesión
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default PatientNavbar;