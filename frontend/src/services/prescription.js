import api from '../config/services';

export const addPrescription = async (prescriptionData) => {
    try {
      const response = await api.post('/prescriptions', prescriptionData);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  export const getPrescriptions = async (page = 1, limit = 10) => {
    try {
      const response = await api.get('/prescriptions', { params: { page, limit } });
      return response.data;
  
  } catch (error) {
      throw error;
    }
  };

  export const getPrescriptionById = async (prescriptionId) => {
    try {
      const response = await api.get(`/prescriptions/${prescriptionId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  export const updatePrescription = async (prescriptionId, prescriptionData) => {
    try {
      const response = await api.put(`/prescriptions/${prescriptionId}`, prescriptionData);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  export const deletePrescription = async (prescriptionId) => {
    try {
      await api.delete(`/prescriptions/${prescriptionId}`);
    } catch (error) {
      throw error;
    }
  };

  export const getPrescriptionsByUser = async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  export const getPrescriptionsByDoctor = async (doctorId) => {
    try {
      const response = await api.get(`/prescriptions/doctor/${doctorId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  };
  
  export const getPrescriptionsByPatient = async (patientId) => {
    try {
      const response = await api.get(`/prescriptions/patient/${patientId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  };