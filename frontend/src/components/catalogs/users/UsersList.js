import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { 
  Container, 
  Typography, 
  Button, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  IconButton,
  CircularProgress
} from '@mui/material';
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
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const result = await getUsers();
      console.log('Respuesta de la API:', result);

      // Asegurar que siempre se obtenga un array válido
      const usersData = Array.isArray(result?.Users) ? result.Users : 
                        Array.isArray(result?.users) ? result.users : [];

      console.log('Usuarios obtenidos:', usersData);

      setUsers(usersData); // Establecer todos los usuarios en el estado
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!id) {
      console.error('ID de usuario inválido:', id);
      return;
    }
    try {
      await deleteUser(id);
      setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id)); // Elimina el usuario del estado
    } catch (error) {
      console.error('Error al eliminar usuario:', error);
    }
  };

  const handleAdd = () => {
    router.push('/catalogs/users/add'); // Navega a la página de agregar usuario
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/users/edit/${id}`); // Navega a la página de edición del usuario
  };

  const handleBack = () => {
    router.back(); // Vuelve a la página anterior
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
            {loading && users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : users.length > 0 ? (
              users.map((user, index) => (
                <TableRow key={user._id || index}>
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
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No users found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default UserList;
