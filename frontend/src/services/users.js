import api from '../config/services';

export const getUsers = async (page = 1, limit = 10) => {
  try {
    const response = await api.get('/users', { params: { page, limit } });
    return response.data;

} catch (error) {
    throw error;
  }
};

export const getUserById = async (id) => {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error en getUserById:', error);
    throw error;
  }
};

export const addUser = async (userData) => {
  try {
    const response = await api.post('/users', userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateUser = async (userData, token) => {
  try {
    const { id, ...rest } = userData; // Extrae el ID del usuario
    const response = await api.put(`/users/${id}`, rest, {
      headers: {
        Authorization: `Bearer ${token}`, // Incluye el token si es necesario
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteUser = async (userId) => {
  try {
    await api.delete(`/users/${userId}`);
  } catch (error) {
    throw error;
  }
};

export const getPatients = async () => {
  try {
    const response = await api.get('/patients'); // Llama al endpoint /patients
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Nueva función para obtener doctores
export const getDoctors = async () => {
  try {
    const response = await api.get('/doctors'); // Llama al endpoint /doctors
    return response.data;
  } catch (error) {
    throw error;
  }
};