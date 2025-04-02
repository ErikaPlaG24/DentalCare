import api from '../config/services';

export const addDiagnostic = async (diagnosticData) => {
    try {
      const response = await api.post('/diagnostics', diagnosticData);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  export const getDiagnostics = async (page = 1, limit = 10) => {
    try {
      const response = await api.get('/diagnostics', { params: { page, limit } });
      return response.data;
  
  } catch (error) {
      throw error;
    }
  };

  export const updateDiagnostic = async (diagnosticId, diagnosticData) => {
    try {
      const response = await api.put(`/diagnostics/${diagnosticId}`, diagnosticData);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  export const deleteDiagnostic = async (diagnosticId) => {
    try {
      await api.delete(`/diagnostics/${diagnosticId}`);
    } catch (error) {
      throw error;
    }
  };

  export const getDiagnosticById = async (diagnosticId) => {
    try {
      const response = await api.get(`/diagnostics/${diagnosticId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  };