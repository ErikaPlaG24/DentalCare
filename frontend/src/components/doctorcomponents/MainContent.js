import React from 'react';
import { Box, Grid, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

const MainContent = () => {
  return (
    <Box sx={{ flexGrow: 1, padding: '2rem', overflowY: 'auto' }}>
      {/* Header */}
      <Typography variant="h4" sx={{ marginBottom: '2rem' }}>
        Appointments Overview
      </Typography>

      {/* Statistics */}
      <Grid container spacing={2} sx={{ marginBottom: '2rem' }}>
        <Grid item xs={4}>
          <Paper sx={{ padding: '1rem', textAlign: 'center' }}>
            <Typography variant="h6">78 Patients</Typography>
          </Paper>
        </Grid>
        <Grid item xs={4}>
          <Paper sx={{ padding: '1rem', textAlign: 'center' }}>
            <Typography variant="h6">12 Reviews</Typography>
          </Paper>
        </Grid>
        <Grid item xs={4}>
          <Paper sx={{ padding: '1rem', textAlign: 'center' }}>
            <Typography variant="h6">13 Appointments</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Upcoming Appointments */}
      <Typography variant="h5" sx={{ marginBottom: '1rem' }}>
        Upcoming Appointments
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Check-Up</TableCell>
              <TableCell>Date and Time</TableCell>
              <TableCell>Note</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>Jhon Mani</TableCell>
              <TableCell>Cavity Filling</TableCell>
              <TableCell>29/06/2025</TableCell>
              <TableCell>...</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Sara Sandival</TableCell>
              <TableCell>Root Canal</TableCell>
              <TableCell>29/06/2025</TableCell>
              <TableCell>Reminder Call</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Aranaz Cicero</TableCell>
              <TableCell>Tooth Extraction</TableCell>
              <TableCell>29/06/2025</TableCell>
              <TableCell>Treatment Plan</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default MainContent;