import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { Container, Typography, Fab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, TablePagination, Box } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ContactsIcon from '@mui/icons-material/Contacts';
import { getAllContacts, deleteContact } from '../../services/contacts';
import { ContactType } from '../users/types';

const ContactList = () => {
  const router = useRouter();
  const [contacts, setContacts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [page, limit]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { total, contacts } = await getAllContacts(page + 1, limit);
      setContacts(contacts);
      setTotal(total);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteContact(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  const handleAdd = () => {
    router.push('/catalogs/contacts/add');
  };

  const handleEdit = (id) => {
    router.push(`/catalogs/contacts/edit/${id}`);
  };

  const handleBack = () => {
    router.push('/catalogs');
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleLimitChange = (event) => {
    setLimit(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Container>
      <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ mb: 2, borderBottom: '2px solid #ccc', pb: 1 }}>
        <Box display="flex" alignItems="center">
          <ContactsIcon sx={{ mr: 1, fontSize: '2rem', color: '#26336C' }} />
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#26336C' }}>
            Contacts
          </Typography>
        </Box>
        <Box display="flex" justifyContent="space-between">
          <Fab color="secondary" aria-label="back" onClick={handleBack} sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </Fab>
          <Fab color="primary" aria-label="add" onClick={handleAdd}>
            <AddIcon />
          </Fab>
        </Box>
      </Box>
      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Actions</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Position</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Notes</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {contacts.map((contact, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <IconButton color="primary" onClick={() => handleEdit(contact._id)} sx={{ mr: 1 }}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(contact._id)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                    <TableCell>{contact.name}</TableCell>
                    <TableCell>{contact.position}</TableCell>
                    <TableCell>{contact.email}</TableCell>
                    <TableCell>{contact.phone}</TableCell>
                    <TableCell>{contact.customerId.name}</TableCell>
                    <TableCell>{contact.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={total}
            page={page}
            onPageChange={handlePageChange}
            rowsPerPage={limit}
            onRowsPerPageChange={handleLimitChange}
            rowsPerPageOptions={[10, 50, 100]}
          />
        </>
      )}
    </Container>
  );
};

ContactList.propTypes = {
  contacts: PropTypes.arrayOf(ContactType),
};

export default ContactList;