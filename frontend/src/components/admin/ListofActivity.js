import React from 'react';
import { List, ListItem, ListItemText, Typography, Box } from '@mui/material';

const ListofActivity = ({ activities }) => {
  return (
    <Box>
      {/* Título */}
      <Typography variant="h5" component="h2" gutterBottom>
        Lista de Actividades
      </Typography>

      {/* Lista */}
      <List>
        {activities.map((activity, index) => (
          <ListItem key={index} sx={{ borderBottom: '1px solid #ccc' }}>
            <ListItemText primary={activity.title} secondary={activity.description} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default ListofActivity;