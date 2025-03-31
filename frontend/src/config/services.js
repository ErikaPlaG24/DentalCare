import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // Asegúrate de que esta variable esté configurada correctamente
});

// Interceptor para agregar el token de autorización a cada solicitud
api.interceptors.request.use(
  (config) => {
    try {
      const token = document.cookie.split('; ').find(row => row.startsWith('token='));
      if (token) {
        config.headers.Authorization = `Bearer ${token.split('=')[1]}`;
      }
    } catch (error) {
      console.error('Error retrieving token from cookies:', error);
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Interceptor para manejar respuestas y refrescar el token si es necesario
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Si el error es 401 (no autorizado) y no se ha intentado refrescar el token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = document.cookie.split('; ').find(row => row.startsWith('refreshToken='));
        if (refreshToken) {
          const refreshTokenValue = refreshToken.split('=')[1];
          const response = await api.post('/auth/refresh-token', { token: refreshTokenValue });

          // Actualiza el token en las cookies
          document.cookie = `token=${response.data.token}; path=/; SameSite=Strict`;

          // Actualiza el encabezado de autorización y reintenta la solicitud original
          originalRequest.headers.Authorization = `Bearer ${response.data.token}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        console.error('Error refreshing token:', refreshError);
        // Opcional: Redirige al usuario al inicio de sesión si el refresh falla
        window.location.href = '/auth/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;