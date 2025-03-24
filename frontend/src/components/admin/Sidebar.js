import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';

const Sidebar = () => {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: '190px',
        height: 'calc(100vh - 64px)', // Ajusta la altura para no interferir con la barra superior
        marginTop: '64px', // Deja espacio para la barra superior
        left: 0,
        backgroundColor: '#A8E6CF', // Color menta
        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Toolbar
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          padding: '20px',
          gap: '20px',
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'bold',
            marginBottom: '20px',
            color: '#000', // Letras negras
          }}
        >
          Menú
        </Typography>
        <Button
          startIcon={<HomeIcon />}
          sx={{
            justifyContent: 'flex-start',
            textTransform: 'none',
            color: '#000', // Letras negras
          }}
          onClick={() => console.log('Volver al homepage')}
        >
          Homepage
        </Button>
        <Button
          startIcon={<LogoutIcon />}
          sx={{
            justifyContent: 'flex-start',
            textTransform: 'none',
            color: '#000', // Letras negras
          }}
          onClick={() => console.log('Cerrar sesión')}
        >
          Log Out
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Sidebar;