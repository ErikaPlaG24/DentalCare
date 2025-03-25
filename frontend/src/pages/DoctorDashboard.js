import React from 'react';
import { Box } from '@mui/material';
import Sidebar from '../components/doctorcomponents/sidebar';
import MainContent from '../components/doctorcomponents/MainContent';
<<<<<<< HEAD
import CheckList from '../components/doctorcomponents/CheckList';
import EditProfile from '../components/doctorcomponents/EdithProfile';
import ContactList from '../components/doctorcomponents/ContactList';
=======
import CheckList from '../components/doctorcomponents/checklist';
>>>>>>> d64972560347423a852cc4bf4d1ed40ac5681e9b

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