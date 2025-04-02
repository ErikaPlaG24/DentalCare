import React from 'react';
import { AppBar, Toolbar, Button } from '@mui/material';
import { useRouter } from 'next/router'; // Importa useRouter
import AppointmentsList from '../catalogs/prescriptions/PrescriptionsList';
import DoctorNavbar from './doctorNavbar';
import AppointmentsDoctor from '../catalogs/appointments/AppointmentsDoctor';


const Doctor = () => {
  const router = useRouter(); // Inicializa el router

  return (
    <>    
     <DoctorNavbar />      

      {/* Mueve AppointmentsList fuera del Toolbar */}
      <AppointmentsDoctor />
    </>
  );
};

export default Doctor;
