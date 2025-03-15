import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';

const Dashboard = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Gráfico de ventas</Typography>
          {/* Aquí puedes agregar el componente del gráfico de ventas */}
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Listado de oportunidades</Typography>
          {/* Aquí puedes agregar el componente del listado de oportunidades */}
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Calendario compacto</Typography>
          {/* Aquí puedes agregar el componente del calendario compacto */}
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Actividades recientes</Typography>
          {/* Aquí puedes agregar el componente de actividades recientes */}
        </Paper>
      </Grid>
    </Grid>
  );
};

export default Dashboard;