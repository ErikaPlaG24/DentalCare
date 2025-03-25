import React from 'react';
import { Box, Grid, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

const MainContent = () => {
  return (
    <Box sx={{ flexGrow: 1, padding: '2rem', overflowY: 'auto' }}>
      {/* Header */}
      <Typography variant="h4" sx={{ marginBottom: '2rem' }}>
        Appointments Overview
      </Typography>

    </Box>
  );
};

export default MainContent;