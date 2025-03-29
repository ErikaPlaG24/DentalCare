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
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getActivities();
      setActivities(result);
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (activityId) => {
    console.log('ID de actividad:', activityId);  // Verifica el valor de activityId
    if (activityId) {
      axios.delete(`/api/activities/${activityId}`)
        .then(response => {
          console.log(response.data);
        })
        .catch(error => {
          console.error('Error al eliminar la actividad:', error);
        });
    } else {
      console.error('ID de actividad no válido');
    }
  };
  

  const handleAdd = () => {
    router.push('/catalogs/activity/add');
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/activity/edit/${id}`);
  };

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
                <TableCell>Name</TableCell>
                <TableCell>Id user</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Deadline</TableCell>
                <TableCell>Message</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {activities.map((activity) => (
                <TableRow key={activity.idActivity}>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleEdit(activity.idActivity)} sx={{ mr: 1 }}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(activity.idActivity)}>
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