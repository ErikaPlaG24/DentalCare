import React from 'react';
import { Box } from '@mui/material';
import Sidebar from '../components/doctorcomponents/sidebar';
import MainContent from '../components/doctorcomponents/MainContent';
import EditProfile from '../components/doctorcomponents/EdithProfile';
import ContactList from '../components/doctorcomponents/ContactList';
import checklist from '../components/doctorcomponents/checklist';
import AppointmentsListByUser from '@/components/catalogs/appointments/AppointmentsListByUser';

const DoctorDashboard = () => {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <Sidebar />

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <MainContent />
        <AppointmentsListByUser />
        <EditProfile />
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <img
            src="/images/Logo.png"
            alt="Logo"
            style={{ width: '450px', marginBottom: '1rem' }}
          />
        </Box>

      </Box>

      <checkList />
    </Box>
  );
};

export default DoctorDashboard;