import React, { createContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import jwt from 'jsonwebtoken';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = Cookies.get('token');
    if (token) {
      const decodedToken = jwt.decode(token);
      if (decodedToken && decodedToken.id) {
        setUser({ id: decodedToken.id, role: decodedToken.role });
        setIsAuthenticated(true);
      } else {
        console.error('Invalid token');
      }
    }
  }, []);

  const login = (token) => {
    Cookies.set('token', token);
    const decodedToken = jwt.decode(token);
    if (decodedToken && decodedToken.id) {
      setUser({ id: decodedToken.id, role: decodedToken.role });
      setIsAuthenticated(true);
    } else {
      console.error('Invalid token');
    }
  };

  const logout = () => {
    Cookies.remove('token');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};