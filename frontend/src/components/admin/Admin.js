import React from 'react';
import { Box } from '@mui/material';
import AdminNavbar from '../admin/AdminNavbar';
import UserList from '../catalogs/users/UsersList';
{/*import ActivityList from '../catalogs/activities/ActivityList';*/} 

const Admin = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <AdminNavbar />
      <Box sx={{ padding: '20px', marginLeft: '0' }}> {/* Sin margen izquierdo */}
        <UserList />
    {/*    <ActivityList />  ActividadList debajo de UserList */} 
      </Box>
    </Box>
  );
};

export default Admin;