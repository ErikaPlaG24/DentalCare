import React, { useEffect, useState, useContext } from 'react';
import { useRouter } from 'next/router';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getActivities, deleteActivity } from '../../../services/activities';
import { AppBar, Toolbar } from '@mui/material';
import { Box } from '@mui/system';
import { AuthContext } from '../../../context/authcontext'; // Importa el contexto de autenticación

const stateMapping = {
  pendiente: 'Pendiente',
  completado: 'Completado',
  atrasado: 'Atrasado',
};

const ActivityList = () => {
  const router = useRouter();
  const { user } = useContext(AuthContext); // Obtén el usuario autenticado desde el contexto
  const [activities, setActivities] = useState([]); // Estado para almacenar las actividades
  const [loading, setLoading] = useState(true); // Estado para manejar el estado de carga

  // Función para obtener las actividades desde el backend
  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getActivities(); // Llama a la API para obtener todas las actividades
      console.log('Actividades obtenidas:', result); // Verifica los datos obtenidos

      // Filtra las actividades según el ID del usuario autenticado
      const userActivities = result.filter((activity) => activity.id_user === user.id);
      setActivities(userActivities); // Almacena las actividades filtradas en el estado
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  };

  // useEffect para cargar las actividades al montar el componente
  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  // Función para manejar la redirección a la página de edición
  const handleEdit = (id) => {
    router.push(`/catalogs/activity/edit/${id}`);
  };

  // Función para manejar la eliminación de una actividad
  const handleDelete = async (activityId) => {
    console.log('ID de actividad:', activityId); // Verifica el ID de la actividad
    if (activityId) {
      try {
        await deleteActivity(activityId); // Llama a la API para eliminar la actividad
        fetchData(); // Recarga la lista de actividades después de eliminar
      } catch (error) {
        console.error('Error al eliminar la actividad:', error);
      }
    } else {
      console.error('ID de actividad no válido');
    }
  };

  // Función para redirigir a la página de agregar actividad
  const handleAdd = () => {
    router.push('/catalogs/activity/add');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Barra lateral */}
      <AppBar position="fixed" sx={{ width: '200px', backgroundColor: '#A8E6CF' }}>
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            height: '100vh',
            top: '64px',
            flexDirection: 'column',
            left: '0',
            position: 'fixed',
            width: '200px',
            backgroundColor: '#A8E6CF',
          }}
        >
          <Button
            variant="contained"
            color="primary"
            sx={{ mb: 2, mt: 4 }}
            onClick={() => router.push('/assistent')} // Redirige al asistente
          >
            Appointments
          </Button>
        </Toolbar>
      </AppBar>

      {/* Contenido principal */}
      <Container sx={{ marginLeft: '220px', paddingTop: '20px' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Activities
        </Typography>
        <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
          Add New Activity
        </Button>

        {loading ? (
          <Typography>Loading...</Typography>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Actions</TableCell>
                  <TableCell>Id user</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Message</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {activities.map((activity) => (
                  <TableRow key={activity._id}>
                    <TableCell>
                      <IconButton color="primary" onClick={() => handleEdit(activity._id)} sx={{ mr: 1 }}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(activity._id)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                    <TableCell>{activity.id_user}</TableCell>
                    <TableCell>{activity.name}</TableCell>
                    <TableCell>{activity.message}</TableCell>
                    <TableCell>{stateMapping[activity.status]}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </Box>
  );
};

export default ActivityList;