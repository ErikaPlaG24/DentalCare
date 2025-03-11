import React from 'react';
import { List } from '@mui/material';
import UserListItem from './UserListItem';

const UserList = ({ users }) => {
  return (
    <List>
      {users.map((user) => (
        <UserListItem key={user.id} user={user} />
      ))}
    </List>
  );
};

export default UserList;