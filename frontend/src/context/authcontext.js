import React, { createContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import jwt from 'jsonwebtoken';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = Cookies.get('token');
    if (token) {
      const decoded = jwt.decode(token);
      if (decoded && decoded.id) {
        setUser(decoded);
        setIsAuthenticated(true);
      }
    }
  }, []);

  const login = (token) => {
    Cookies.set('token', token, { expires: 7 });
    const decodedToken = jwt.decode(token);
    if (decodedToken && decodedToken.id) {
      setUser(decodedToken);
      setIsAuthenticated(true);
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