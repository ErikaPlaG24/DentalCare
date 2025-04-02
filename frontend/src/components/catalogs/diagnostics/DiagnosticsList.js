import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getDiagnostics, deleteDiagnostic } from '../../../services/diagnostic';

const DiagnosticsList = () => {
  const router = useRouter();
  const [diagnostics, setDiagnostics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getDiagnostics();
      if (result && Array.isArray(result.diagnostics)) {
        setDiagnostics(result.diagnostics); // Accede a la propiedad 'diagnostics'
      } else {
        console.error('Expected an array in result.diagnostics but got:', result);
        setDiagnostics([]);
      }
    } catch (error) {
      console.error('Error fetching diagnostics:', error);
      setDiagnostics([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDiagnostic(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting diagnostic:', error);
    }
  };

  const handleAdd = () => {
    router.push('/catalogs/diagnostic/add');
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/diagnostic/edit/${id}`);
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Diagnostics
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add New Diagnostic
      </Button>
      <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mb: 2, ml: 2 }}>
        Back
      </Button>
      {loading ? (
        <Typography>Loading...</Typography>
      ) : diagnostics.length === 0 ? (
        <Typography>No diagnostics found.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Actions</TableCell>
                <TableCell>Patient ID</TableCell>
                <TableCell>Symptoms</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {diagnostics.map((diagnostic) => (
                <TableRow key={diagnostic._id}>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleEdit(diagnostic._id)} sx={{ mr: 1 }}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(diagnostic._id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                  <TableCell>{diagnostic.Id_Patient}</TableCell>
                  <TableCell>{diagnostic.symptoms}</TableCell>
                  <TableCell>{new Date(diagnostic.date).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default DiagnosticsList;