import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { authMiddleware } from '@/utils/auth';

const DashboardPage = () => {
  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" gutterBottom>
          This is the dashboard page.
        </Typography>
      </Box>
    </Container>
  );
};

export const getServerSideProps = authMiddleware(async (context) => {
  return {
    props: {},
  };
});

export default DashboardPage;