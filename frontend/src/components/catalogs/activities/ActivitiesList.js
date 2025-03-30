import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getActivities, deleteActivity } from '../../../services/activities';

const stateMapping = {
  pendiente: 'Pendiente',
  completado: 'Completado',
  atrasado: 'Atrasado',
};

const ActivityList = () => {
  const router = useRouter();
  const [activities, setActivities] = useState([]); // Estado para almacenar las actividades
  const [loading, setLoading] = useState(true); // Estado para manejar el estado de carga

  // Función para obtener las actividades desde el backend
  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getActivities(); // Llama a la API para obtener las actividades
      console.log('Actividades obtenidas:', result); // Verifica los datos obtenidos
      setActivities(result); // Almacena las actividades en el estado
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  };

  // useEffect para cargar las actividades al montar el componente
  useEffect(() => {
    fetchData();
  }, []);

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

  // Función para regresar a la página anterior
  const handleBack = () => {
    router.back();
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Activities
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add New Activity
      </Button>
      <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mb: 2, ml: 2 }}>
        Back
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
                <TableCell>Date</TableCell>
                <TableCell>Deadline</TableCell>
                <TableCell>Message</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
                         {activities.map((activity) => (
                <TableRow key={activity._id}>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleEdit(activity._id)} // Usa _id en lugar de idActivity
                      sx={{ mr: 1 }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(activity._id)} // Usa _id en lugar de idActivity
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                  <TableCell>{activity.id_user}</TableCell>
                  <TableCell>{activity.name}</TableCell>
                  <TableCell>{activity.create_date}</TableCell>
                  <TableCell>{activity.deadline}</TableCell>
                  <TableCell>{activity.message}</TableCell>
                  <TableCell>{stateMapping[activity.status]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default ActivityList;