import React from 'react';
import { AppBar, Toolbar, Button } from '@mui/material';
import { useRouter } from 'next/router'; // Importa useRouter
import AppointmentsList from '../catalogs/appointments/AppointmentsPatient';
import PatientNavbar from './PatientNavar';
import AppointmentsPatient from '../catalogs/appointments/AppointmentsPatient';

const Patient = () => {
  const router = useRouter(); // Inicializa el router

  return (
    <>    
     <PatientNavbar />      

      {/* Mueve AppointmentsList fuera del Toolbar */}
      <AppointmentsPatient />
    </>
  );
};

export default Patient;