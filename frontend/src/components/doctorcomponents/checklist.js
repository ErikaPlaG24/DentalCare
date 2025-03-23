import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';

const Checklist = () => {
  return (
    <Box
      sx={{
        width: '300px',
        backgroundColor: '#F4F4F4',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Typography variant="h6" sx={{ marginBottom: '1rem' }}>
        Tasks
      </Typography>
      {[1, 2, 3, 4].map((task, index) => (
        <Box
          key={index}
          sx={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1rem',
            padding: '0.5rem',
            backgroundColor: '#E0F7FA',
            borderRadius: '5px',
          }}
        >
          <Avatar sx={{ backgroundColor: '#4CAF50', marginRight: '1rem' }}>✔</Avatar>
          <Typography>Task {task}</Typography>
        </Box>
      ))}
    </Box>
  );
};

export default Checklist;