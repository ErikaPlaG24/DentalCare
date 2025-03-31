import api from '../config/services';

export const addAppointment = async (appointmentData) => {
  try {
    const response = await api.post('/appointment', appointmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAppointments = async (page = 1, limit = 10) => {
  try {
    const response = await api.get('/appointments', { params: { page, limit } });
    console.log('Appointments:', response.data); 
    return response.data.appointments; // Asegúrate de devolver el array de citas
  } catch (error) {
    console.error('Error fetching appointments:', error);
    throw error;
  }
};

export const getAppointmentById = async (appointmentId) => {
  try {
    const response = await api.get(`/appointments/${appointmentId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateAppointment = async (id, appointmentData) => {
  try {
    if (!id) {
      throw new Error('El ID de la cita es requerido.');
    }
    const response = await api.put(`/appointments/${id}`, appointmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteAppointment = async (appointmentId) => {
  try {
    await api.delete(`/appointments/${appointmentId}`);
  } catch (error) {
    throw error;
  }
};

export const getAppointmentsByDoctor = async (doctorId) => {
  try {
    const response = await api.get(`/appointments/doctor/${doctorId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAppointmentsByPatient = async (patientId) => {
  try {
    const response = await api.get(`/appointments/patient/${patientId}`);
    console.log('Response from backend:', response.data); // Verifica la respuesta del backend
    return response.data || []; // Devuelve un array vacío si no hay datos
  } catch (error) {
    console.error('Error in getAppointmentsByPatient:', error); // Log del error
    throw error;
  }
};

export const getAvailableSlots = async (doctorId, date) => {
  try {
    const response = await api.get('/availableSlots', {
      params: { Id_Doctor: doctorId, Date_Appointment: date },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching available slots:', error);
    throw error;
  }
};