import React from 'react';
import { Box } from '@mui/material';
import MainContent from '../components/doctorcomponents/MainContent';
import AppointmentsListByUser from '@/components/catalogs/appointments/AppointmentsListByUser';

const DoctorDashboard = () => {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <AppointmentsListByUser />
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
        </Box>
      </Box> 
    </Box>
  );
};

export default DoctorDashboard;