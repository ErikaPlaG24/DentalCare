import React, { createContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import jwt from 'jsonwebtoken';
import { useRouter } from 'next/router';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = Cookies.get('token');
    if (token) {
      try {
        const decodedToken = jwt.decode(token);
        if (decodedToken && decodedToken.userId) {
          setUser({ id: decodedToken.userId, role: decodedToken.role });
          setIsAuthenticated(true);
        } else {
          console.error('Invalid token structure');
        }
      } catch (error) {
        console.error('Error decoding token:', error);
      }
    }
  }, []);

  const login = (token) => {
    Cookies.set('token', token);
    const decodedToken = jwt.decode(token);
    setUser({ id: decodedToken.userId, role: decodedToken.role });
    setIsAuthenticated(true);
  };

       const logout = () => {
      Cookies.remove('token'); // Elimina el token de acceso
      Cookies.remove('refreshToken'); // Elimina el refreshToken
      setUser(null); // Restablece el usuario
      setIsAuthenticated(false); // Cambia el estado de autenticación
     
    };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};