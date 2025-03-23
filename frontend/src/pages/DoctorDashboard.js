import React from 'react';
import { Box } from '@mui/material';
import Sidebar from '../components/doctorcomponents/Sidebar';
import MainContent from '../components/doctorcomponents/MainContent';
import CheckList from '../components/doctorcomponents/CheckList';

const DoctorDashboard = () => {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <MainContent />
      </Box>

      {/* Checklist */}
      <CheckList />
    </Box>
  );
};

export default DoctorDashboard;