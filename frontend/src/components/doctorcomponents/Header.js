import React from 'react';
import { Box, Typography } from '@mui/material';

const Header = () => {
  return (
    <Box sx={{ textAlign: 'center', marginBottom: '2rem' }}>
      <img src="/path-to-logo.png" alt="Logo" style={{ width: '150px', marginBottom: '1rem' }} />
      <Typography variant="h5">Dr. Victor Cruz Serino</Typography>
      <Typography variant="body1">Especialista en medicina interna</Typography>
      <Typography variant="body2">Universidad Nacional Autónoma de México</Typography>
      <Typography variant="body2">Cédula de especialidad: 94998765</Typography>
    </Box>
  );
};

export default Header;