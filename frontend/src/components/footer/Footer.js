import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ p: 2, bgcolor: 'background.paper' }}>
      <Typography variant="body2" color="textSecondary" align="center">
        &copy; {new Date().getFullYear()} Dental-Care CRM PWA
      </Typography>
    </Box>
  );
};

export default Footer;