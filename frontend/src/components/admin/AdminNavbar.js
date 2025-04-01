import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useRouter } from 'next/router';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const AdminNavbar = () => {
  const router = useRouter();

  // Función para manejar el cierre de sesión
  const handleLogout = () => {
    localStorage.removeItem('token'); // Eliminar el token de autenticación
    localStorage.removeItem('userData'); // Opcional: Eliminar otros datos del usuario
    router.push('/login'); // Redirigir a la página de inicio de sesión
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

          <Button variant="contained" color="primary" href="/HomeAdmin" sx={{ mr: 2 }}>
            Panel Admin
          </Button>

          {/* Botón de Cerrar Sesión con la función handleLogout */}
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