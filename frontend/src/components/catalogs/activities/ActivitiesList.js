import React, { useEffect, useState, useContext } from 'react';
import { useRouter } from 'next/router';
import { Container, Typography, Button, Grid, Card, CardContent, CardActions, IconButton, Avatar } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getActivities, deleteActivity } from '../../../services/activities';
import { AuthContext } from '../../../context/authcontext';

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
    <Container>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mt: 4 }}>
        Activities
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add New Activity
      </Button>

      {loading ? (
        <Typography align="center">Loading...</Typography>
      ) : activities.length === 0 ? (
        <Typography align="center">No activities available.</Typography>
      ) : (
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {activities.map((activity) => (
            <Grid item xs={12} sm={6} md={4} key={activity._id}>
              <Card sx={{ borderRadius: 4, boxShadow: 3 }}>
                <CardContent>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item>
                      <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                        {activity.name?.charAt(0) || '?'}
                      </Avatar>
                    </Grid>
                    <Grid item xs>
                      <Typography variant="h6">{activity.name || 'No Name'}</Typography>
                      <Typography variant="body2" color="textSecondary">
                        {activity.message || 'No Message'}
                      </Typography>
                    </Grid>
                  </Grid>
                  <Typography variant="body2" color="textSecondary" sx={{ mt: 2 }}>
                    Status: {stateMapping[activity.status] || 'Unknown Status'}
                  </Typography>
                </CardContent>
                <CardActions>
                  <IconButton color="primary" onClick={() => handleEdit(activity._id)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(activity._id)}>
                    <DeleteIcon />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default ActivityList;