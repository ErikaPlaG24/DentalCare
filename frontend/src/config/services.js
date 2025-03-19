import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = document.cookie.split('; ').find(row => row.startsWith('token='));
    if (token) {
      config.headers.Authorization = `Bearer ${token.split('=')[1]}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = document.cookie.split('; ').find(row => row.startsWith('refreshToken='));
      if (refreshToken) {
        const response = await api.post('/auth/refresh-token', { token: refreshToken.split('=')[1] });
        document.cookie = `token=${response.data.token}; path=/`;
        originalRequest.headers.Authorization = `Bearer ${response.data.token}`;
        return api(originalRequest);
      }
    }
    return Promise.reject(error);
  }
);

export default api;