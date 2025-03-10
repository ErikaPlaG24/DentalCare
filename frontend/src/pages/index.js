import React from 'react';
import { Typography, Container } from '@mui/material';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Unstable_Grid2'; // Importa Grid2 desde el módulo inestable
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';

const HomePage = () => {
  return (
    <Container color="primary">
      <Stack spacing={2} direction="row">
        <Box
          sx={{
            width: 100,
            height: 100,
            borderRadius: 1,
            bgcolor: 'primary.main',
            '&:hover': {
              bgcolor: 'primary.light',
            },
          }}
        />
        <Box
          sx={{
            width: 100,
            height: 100,
            borderRadius: 1,
            bgcolor: 'secondary.main',
            '&:hover': {
              bgcolor: 'secondary.light',
            },
          }}
        />
      </Stack>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="div">
                DentalCare
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Test color.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid xs={12} sm={6} md={4}>
          <Button variant="contained" color="primary">
            Si
          </Button>
        </Grid>
        <Grid xs={12} sm={6} md={4}>
          <Button variant="outlined" color="secondary">
            No
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
};

export default HomePage;