import React from 'react';
import { useRouter } from 'next/router';
import { Box, Typography, Button } from '@mui/material'; // Asegúrate de importar Box aquí
import AddIcon from '@mui/icons-material/Add';
import Navbar from '../layout/Navbar';
import TableComponent from './TableComponent';
import ListofActivity from './ListofActivity';

const Admin = () => {
  const router = useRouter();

  const handleAddUser = () => {
    router.push('/catalogs/users/add'); // Asegúrate de que esta ruta coincida con la configuración de tu aplicación
  };

  const rows = [
    { id: 1, userName: 'jdoe', name: 'John', lastname: 'Doe', phone: '123456789', email: 'jdoe@example.com', age: '30', role: 'Patient', status: 'Active' },
    { id: 2, userName: 'asmith', name: 'Alice', lastname: 'Smith', phone: '987654321', email: 'asmith@example.com', age: '25', role: 'Doctor', status: 'Active' },
  ];

  const activities = [
    { title: 'Revisión de pacientes', description: 'Revisar el historial de los pacientes del día.' },
    { title: 'Llamadas pendientes', description: 'Contactar a los pacientes que no asistieron a su cita.' },
    { title: 'Actualización de inventario', description: 'Verificar y actualizar el inventario de materiales.' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Navbar */}
      <Navbar />

      {/* Contenido principal */}
      <Box sx={{ marginLeft: '220px', padding: '20px', flex: 1, display: 'flex', gap: '20px' }}>
        {/* Tabla */}
        <Box sx={{ flex: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
              Lista de Usuarios
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={handleAddUser}
            >
              Agregar Usuario
            </Button>
          </Box>
          <TableComponent rows={rows} />
        </Box>

        {/* Lista de actividades */}
        <Box sx={{ flex: 1 }}>
          <ListofActivity activities={activities} />
        </Box>
      </Box>
    </Box>
  );
};

export default Admin;