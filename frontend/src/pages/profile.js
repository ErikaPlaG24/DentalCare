import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { authMiddleware } from '../utils/auth';

const ProfilePage = () => {
  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          User Profile
        </Typography>
        <Typography variant="body1" gutterBottom>
          This is the user profile page.
        </Typography>
      </Box>
    </Container>
  );
};

/*export const getServerSideProps = authMiddleware(async (context) => {
  return {
    props: {},
  };
});
*/
export default ProfilePage;