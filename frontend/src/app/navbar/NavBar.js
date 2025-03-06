import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';

const NavBar = () => {
  return (
    <AppBar position='static'>
      <Toolbar>
        <Typography variant='h2'>
          Impulsa CRM App
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;