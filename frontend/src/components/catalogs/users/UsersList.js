import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getUsers, deleteUser } from '../../../services/users';

const roleMapping = {
  Admin: 'Admin',
  Doctor: 'Doctor',
  Assistent: 'Assistent',
  Patient: 'Patient',
};

const UserList = () => {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

   const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getUsers();
      console.log('Fetched users:', result); // Verifica la estructura de la respuesta
      setUsers(result.Users); // Asegúrate de que accedes a la propiedad correcta
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!id) {
      console.error('Invalid user ID:', id);
      return;
    }
    try {
      await deleteUser(id);
      fetchData(); // Recarga los datos después de eliminar
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const handleAdd = () => {
    router.push('/catalogs/users/add');
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/users/edit/${id}`);
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Users
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add New User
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
                <TableCell>Username</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Lastname</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Age</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users && users.length > 0 && users.map((user, index) => (
                <TableRow key={user.idUser || user.id || index}>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleEdit(user._id)} sx={{ mr: 1 }}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(user._id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                  <TableCell>{user.userName}</TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.lastname}</TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.age}</TableCell>
                  <TableCell>{roleMapping[user.role]}</TableCell>
                  <TableCell>{user.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default UserList;  