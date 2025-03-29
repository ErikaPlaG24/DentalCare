import api from '../config/services'; // Asegúrate de que este archivo esté correctamente configurado

export const addPrescription = async (prescriptionData) => {
  try {
    const response = await api.post('/prescriptions', prescriptionData); // Corregido el nombre del parámetro
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getPrescriptions = async (page = 1, limit = 10) => {
  try {
    const response = await api.get('/prescriptions', { params: { page, limit } }); // Corregida la URL y los parámetros
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getPrescriptionById = async (prescriptionId) => {
  try {
    const response = await api.get(`/prescriptions/${prescriptionId}`); // Corregida la URL
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updatePrescription = async (prescriptionId, prescriptionData) => {
  try {
    const response = await api.put(`/prescriptions/${prescriptionId}`, prescriptionData); // Corregida la URL
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deletePrescription = async (prescriptionId) => {
  try {
    await api.delete(`/prescriptions/${prescriptionId}`); // Corregida la URL
  } catch (error) {
    throw error;
  }
};

export const getPrescriptionsByUser = async (userId) => {
  try {
    const response = await api.get(`/users/${userId}/prescriptions`); // Asegúrate de que esta ruta sea válida en tu backend
    return response.data;
  } catch (error) {
    throw error;
  }
};