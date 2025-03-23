import React from 'react';
import { Box, Typography } from '@mui/material';

const Header = () => {
  return (
    <Box sx={{ textAlign: 'center', marginBottom: '2rem' }}>
      <img
        src="/images/Logo.png" 
        alt="Logo"
        style={{ width: '150px', marginBottom: '1rem' }}
      />
      <Typography variant="h5">Dr. Manuel Alejandro Hernàndez De La Riva</Typography>
      <Typography variant="body1">Medico Estomatologo</Typography>
      <Typography variant="body2">Universidad Autonoma de Aguascalientes</Typography>
      <Typography variant="body2">Cédula de especialidad: 94998765</Typography>
    </Box>
  );
};

export default Header;