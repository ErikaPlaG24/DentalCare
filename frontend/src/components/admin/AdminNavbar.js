import React, { useContext } from 'react'; // Importa useContext
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Avatar } from '@mui/material';
import { useRouter } from 'next/router';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { AuthContext } from '../../context/authcontext'; // Asegúrate de importar el contexto de autenticación

const AdminNavbar = () => {
  const {logout}=useContext(AuthContext); // Asegúrate de importar el contexto de autenticación
  const router = useRouter();

  // Función para manejar el cierre de sesión
  const handleLogout = () => {
   logout();
   router.push('/auth/login'); // Redirige a /auth/login
  };

  // Función para ir al perfil
  const goToProfile = () => {
    router.push('/profile');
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
            DentalCare Admin
          </Typography>
        </Box>

        {/* Botones de navegación */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, marginLeft: 'auto' }}>
          <Button variant="contained" color="primary" href="/">
            Inicio
          </Button>

          <Button variant="contained" color="primary" href="/catalogs/activity" sx={{ mr: 2 }}>
            Activities
          </Button>

          {/* Icono de perfil */}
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

export default AdminNavbar;