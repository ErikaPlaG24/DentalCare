import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getPrescriptions, deletePrescription } from '../../../services/prescription';

const PrescriptionsList = () => {
  const router = useRouter();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getPrescriptions();
      console.log('Prescriptions:', result);

      const prescriptionsArray = Array.isArray(result) ? result : result.prescriptions || [];
      setPrescriptions(prescriptionsArray);
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePrescription(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting prescription:', error);
    }
  };

  const handleAdd = () => {
    router.push('/catalogs/prescription/add');
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/prescriptions/edit/${id}`);
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Prescriptions
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add New Prescription
      </Button>
      <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mb: 2, ml: 2 }}>
        Back
      </Button>
      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Actions</TableCell>
                <TableCell>Patient</TableCell>
                <TableCell>Doctor</TableCell>
                <TableCell>Medication</TableCell>
                <TableCell>Dosage</TableCell>
                <TableCell>Instructions</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {prescriptions && prescriptions.length > 0 ? (
                prescriptions.map((prescription) => {
                  console.log('Prescription:', prescription);
                  return (
                    <TableRow key={prescription._id}>
                      <TableCell>
                        <IconButton
                          color="primary"
                          onClick={() => handleEdit(prescription._id)}
                          sx={{ mr: 1 }}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(prescription._id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                      <TableCell>{prescription.Patient || 'N/A'}</TableCell>
                      <TableCell>{prescription.Age || 'N/A'}</TableCell>
                      <TableCell>{prescription.Medicine || 'N/A'}</TableCell>
                      <TableCell>{prescription.Dosage || 'N/A'}</TableCell>
                      <TableCell sx={{ whiteSpace: 'normal', wordWrap: 'break-word' }}>
                        {prescription.Prescription || 'N/A'}
                      </TableCell>
                      <TableCell>
                        {prescription.Date_Issue
                          ? new Date(prescription.Date_Issue).toLocaleDateString()
                          : 'N/A'}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No prescriptions found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default PrescriptionsList;