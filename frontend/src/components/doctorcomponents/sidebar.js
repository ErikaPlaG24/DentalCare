import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Home, CalendarToday, People, Logout } from '@mui/icons-material';

const Sidebar = () => {
  return (
    <AppBar
      position="static"
      sx={{
        width: '200px',
        height: '100vh',
        backgroundColor: '#A8E6CF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        padding: '1rem',
      }}
    >
      <Toolbar
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          width: '100%',
        }}
      >
        <Typography variant="h6" sx={{ marginBottom: '1rem' }}>
          MediDash
        </Typography>
        <Button startIcon={<Home />} sx={{ marginBottom: '0.5rem' }}>
          Home
        </Button>
        <Button startIcon={<CalendarToday />} sx={{ marginBottom: '0.5rem' }}>
          Appointments
        </Button>
        <Button startIcon={<People />} sx={{ marginBottom: '0.5rem' }}>
          Patients
        </Button>
        <Box sx={{ flexGrow: 1 }} />
        <Button startIcon={<Logout />} color="error">
          Log out
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Sidebar;