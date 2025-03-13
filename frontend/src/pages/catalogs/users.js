import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, List, ListItem, ListItemText } from '@mui/material';
import UserList from '../../components/users/UserList';
import { getUsers } from '../../services/users';

const UsersPage = ({ handleError }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        handleError('Failed to fetch users');
        console.error('Failed to fetch users:', error);
      }
    };

    fetchUsers();
  }, [handleError]);

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Users
        </Typography>
        <UserList users={users} />
      </Box>
    </Container>
  );
};

export default UsersPage;