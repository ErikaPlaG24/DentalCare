import React from 'react';
import { Container, Grid, Typography } from '@mui/material';
import { useRouter } from 'next/router';
import CatalogCard from '../components/catalog/CatalogCard';
import { authMiddleware } from '../utils/auth';

const catalogs = [
  { name: 'Appointments', path: 'appointments' },
  { name: 'Prescriptions', path: 'prescription' },
  { name: 'Users', path: 'users' },
  { name: 'Diagnostics', path: 'diagnostic' },
  { name: 'Activities', path: 'activity' },
  
];

const CatalogsPage = () => {
  const router = useRouter();

  const handleCatalogClick = (path) => {
    router.push(`/catalogs/${path}`);
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Catalogs
      </Typography>
      <Grid container spacing={3}>
        {catalogs.map((catalog) => (
          <CatalogCard key={catalog.path} catalog={catalog} onClick={handleCatalogClick} />
        ))}
      </Grid>
    </Container>
  );
};
/*export const getServerSideProps = authMiddleware(async (context) => {
  const { req } = context;
  const userId = req.user.Id_User;

  return {
    props: { userId },
  };
});*/
export default CatalogsPage;