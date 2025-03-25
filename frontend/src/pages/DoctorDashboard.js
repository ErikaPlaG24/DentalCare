import React from 'react';
import { Box } from '@mui/material';
import Sidebar from '../components/doctorcomponents/Sidebar';
import MainContent from '../components/doctorcomponents/MainContent';
import CheckList from '../components/doctorcomponents/CheckList';
import EditProfile from '../components/doctorcomponents/EdithProfile';
import ContactList from '../components/doctorcomponents/ContactList';

const DoctorDashboard = () => {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <MainContent />

        
        <EditProfile />
        {/* Logo Centrado */}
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

      {/* Checklist */}
      <CheckList />
    </Box>
  );
};

export default DoctorDashboard;