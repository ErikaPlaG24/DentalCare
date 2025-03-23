import React from 'react';
import { Box } from '@mui/material';
import Sidebar from './components/doctorcomponents/Sidebar';
import MainContent from './components/doctorcomponents/MainContent';
import Checklist from './components/doctorcomponents/Checklist';

const App = () => {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      <MainContent />
      <Checklist />
    </Box>
  );
};

export default App;