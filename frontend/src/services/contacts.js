import api from '../config/services';

export const getAllContacts = async (page = 1, limit = 10) => {
  try {
    const response = await api.get('/contacts', { params: { page, limit } });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getContactById = async (contactId) => {
  try {
    const response = await api.get(`/contacts/${contactId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createContact = async (contactData) => {
  try {
    const response = await api.post('/contacts', contactData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateContact = async (contactId, contactData) => {
  try {
    const response = await api.put(`/contacts/${contactId}`, contactData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteContact = async (contactId) => {
  try {
    await api.delete(`/contacts/${contactId}`);
  } catch (error) {
    throw error;
  }
};