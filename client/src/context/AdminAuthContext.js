// client/src/context/AdminAuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('adminAuthToken'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This effect validates the token on initial load
    const validateToken = async () => {
      if (token) {
        try {
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          const res = await axios.get('/api/auth/me');
          // Check if the user is an admin
          if (res.data.role === 'admin') {
            setAdminUser(res.data);
          } else {
            // User is valid but not an admin, so log them out of the admin context
            throw new Error('User is not an admin');
          }
        } catch (err) {
          localStorage.removeItem('adminAuthToken');
          setToken(null);
          setAdminUser(null);
        }
      }
      setLoading(false);
    };
    validateToken();
  }, [token]);

  // Admin login uses the SAME endpoint as customer, but we check the role
  const adminLogin = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password });
    const { token } = res.data;
    
    // Verify the user is an admin before setting the state
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    const userRes = await axios.get('/api/auth/me');

    if (userRes.data.role !== 'admin') {
      delete axios.defaults.headers.common['Authorization'];
      throw new Error('Access Denied: Not an administrator.');
    }

    localStorage.setItem('adminAuthToken', token);
    setAdminUser(userRes.data);
    setToken(token);
  };

  const adminLogout = () => {
    localStorage.removeItem('adminAuthToken');
    setAdminUser(null);
    setToken(null);
  };

  const value = { adminUser, token, adminLogin, adminLogout, loading };

  return <AdminAuthContext.Provider value={value}>{!loading && children}</AdminAuthContext.Provider>;
};

export const useAdminAuth = () => useContext(AdminAuthContext);