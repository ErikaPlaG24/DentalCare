import React from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';

const RecipeForm = () => {
  return (
    <Box sx={{ padding: '2rem', backgroundColor: '#F9F9F9', borderRadius: '8px' }}>
      <Typography variant="h6" sx={{ marginBottom: '1rem' }}>
        Crear Receta
      </Typography>
      <TextField
        fullWidth
        label="Paciente"
        variant="outlined"
        sx={{ marginBottom: '1rem' }}
      />
      <TextField
        fullWidth
        label="Edad"
        variant="outlined"
        sx={{ marginBottom: '1rem' }}
      />
      <TextField
        fullWidth
        label="Medicamento"
        variant="outlined"
        sx={{ marginBottom: '1rem' }}
      />
      <TextField
        fullWidth
        label="Dosis"
        variant="outlined"
        sx={{ marginBottom: '1rem' }}
      />
      <TextField
        fullWidth
        label="Indicaciones"
        variant="outlined"
        multiline
        rows={4}
        sx={{ marginBottom: '1rem' }}
      />
      <Button variant="contained" color="primary">
        Guardar Receta
      </Button>
    </Box>
  );
};

export default RecipeForm;