import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import AddAppointment from '../catalogs/appointments/AddAppointment';

const Asisstent = () => {
  return (
   
    <AppBar position="static">
  <Toolbar sx={{ display: 'flex', justifyContent: 'flex-end', height: '100vh', 
    flexDirection: 'column', left: '0', position: 'fixed', width: '200px', backgroundColor: '#A8E6CF' }}>
 <AddAppointment />
  </Toolbar>
</AppBar>
  );
};

export default Asisstent;