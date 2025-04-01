import React from 'react';
import { AppBar, Toolbar, Button } from '@mui/material';
import { useRouter } from 'next/router'; // Importa useRouter
import AppointmentsList from '../catalogs/appointments/AppointmentsList';

const Asisstent = () => {
  const router = useRouter(); // Inicializa el router

  return (
    <>
      <AppBar position="static">
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'flex-start', // Alinea los elementos al inicio
            alignItems: 'center', // Centra los elementos horizontalmente
            height: '100vh',
            flexDirection: 'column',
            left: '0',
            position: 'fixed',
            width: '200px',
            backgroundColor: '#A8E6CF',
            
          }}
        >
          {/* Botón que redirige al catálogo de actividades */}
          <Button
            variant="contained"
            color="primary"
            sx={{ mb: 2, mt: 4 }} // Margen inferior para separar el botón de otros elementos
            onClick={() => router.push('/catalogs/activity')} // Redirige al catálogo de actividades
          >
            Activities
          </Button>
        </Toolbar>
      </AppBar>
      {/* Mueve AppointmentsList fuera del Toolbar */}
      <AppointmentsList />
    </>
  );
};

export default Asisstent;