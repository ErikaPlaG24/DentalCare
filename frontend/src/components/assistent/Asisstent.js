import React from 'react';
import { AppBar, Toolbar, Button } from '@mui/material';
import { useRouter } from 'next/router'; // Importa useRouter
import AppointmentsList from '../catalogs/appointments/AppointmentsList';
import AssistentNavbar from './AssistentNavbar';

const Asisstent = () => {
  const router = useRouter(); // Inicializa el router

  return (
    <>    
     <AssistentNavbar />      

      {/* Mueve AppointmentsList fuera del Toolbar */}
      <AppointmentsList />
    </>
  );
};

export default Asisstent;