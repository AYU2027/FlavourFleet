// client/src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

// 1. Create the Context
const AuthContext = createContext(null);

// 2. Create the Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken'));
  const [loading, setLoading] = useState(true); // To check initial auth status

  // This effect runs on initial app load to see if a user is already logged in
  useEffect(() => {
    const validateToken = async () => {
      if (token) {
        try {
          // Set the token in axios headers for all subsequent requests
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          // Fetch the user profile to validate the token
          const res = await axios.get('/api/auth/me');
          setUser(res.data);
        } catch (err) {
          // Token is invalid or expired
          localStorage.removeItem('authToken');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    validateToken();
  }, [token]);

  // Login function
  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password });
    const { token } = res.data;
    localStorage.setItem('authToken', token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    const userRes = await axios.get('/api/auth/me');
    setUser(userRes.data);
    setToken(token);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('authToken');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    setToken(null);
  };

  // The value provided to the consuming components
  const authContextValue = { user, token, login, logout, loading };

  return (
    <AuthContext.Provider value={authContextValue}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// 3. Create the custom hook for easy consumption
export const useAuth = () => {
  return useContext(AuthContext);
};