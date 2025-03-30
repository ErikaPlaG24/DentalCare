import api from '../config/services';

export const createActivity = async (activityData) => {
  try {
    const response = await api.post('/activities', activityData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getActivities = async (page = 1, limit = 10) => {
  try {
    const response = await api.get('/activities', { params: { page, limit } });
    return response.data.activities;

} catch (error) {
    throw error;
  }
};

export const getActivityById = async (activityId) => {
    try {
      const response = await api.get(`/activities/${activityId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  export const updateActivity = async (activityId, activityData) => {
    try {
      const response = await api.put(`/activities/${activityId}`, activityData); // Cambiado de /users a /activities
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  export const deleteActivity = async (activityId) => {
    try {
      await api.delete(`/activities/${activityId}`);
    } catch (error) {
      throw error;
    }
  };

  export const getActivitiesPerUser = async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  };