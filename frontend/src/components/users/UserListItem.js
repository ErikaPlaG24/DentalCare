import React from 'react';
import { ListItem, ListItemText } from '@mui/material';

const UserListItem = ({ user }) => {
  return (
    <ListItem>
      <ListItemText primary={user.name} secondary={user.email} />
    </ListItem>
  );
};

export default UserListItem;