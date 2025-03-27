import React from 'react';
import { Box } from '@mui/material';
import Sidebar from '../components/doctorcomponents/sidebar';
import Header from '../components/doctorcomponents/Header';
import RecipeForm from '../components/doctorcomponents/Recipeform';

const RecipePage = () => {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, padding: '2rem' }}>
        <Header />
        <RecipeForm />
      </Box>
    </Box>
  );
};

export default RecipePage;