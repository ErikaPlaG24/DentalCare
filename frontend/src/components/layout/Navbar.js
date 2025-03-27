import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';


const NavBar = () => {
  return (   
    <AppBar position="static">
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <img
            src="/logo.png" 
            alt="DentalCare Logo"
            style={{ width: '50px', height: '50px', marginRight: '10px' }}
          />
          <Typography variant="h6">
            DentalCare
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, marginLeft: 'auto' }}>
           <Button variant="contained" color="primary" href="/">
            Inicio
          </Button>
          <Button variant="contained" color="primary" href="/auth/register" sx={{ mr: 2 }}>
            Registrarse
          </Button>
          <Button variant="contained" color="primary" href="/auth/login">
            Iniciar Sesión
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;