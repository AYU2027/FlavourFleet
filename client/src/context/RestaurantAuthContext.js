// client/src/context/RestaurantAuthContext.js
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axios from 'axios';

const RestaurantAuthContext = createContext(null);

export const RestaurantAuthProvider = ({ children }) => {
  const [restaurantUser, setRestaurantUser] = useState(null);
  const [restaurantDetails, setRestaurantDetails] = useState(null); // <-- NEW STATE
  const [token, setToken] = useState(localStorage.getItem('restaurantAuthToken'));
  const [loading, setLoading] = useState(true);

  const fetchRestaurantDetails = useCallback(async (restaurantId) => {
    try {
      const res = await axios.get(`/api/restaurants/${restaurantId}`);
      setRestaurantDetails(res.data.restaurant); // Store the restaurant's details
    } catch (err) {
      console.error("Could not fetch restaurant details", err);
    }
  }, []);

  useEffect(() => {
    const validateToken = async () => {
      if (token) {
        try {
          const decoded = JSON.parse(atob(token.split('.')[1]));
          setRestaurantUser(decoded.account);
          // Fetch details on initial load
          await fetchRestaurantDetails(decoded.account.restaurantId);
        } catch (err) {
          // ... (logout logic remains the same)
        }
      }
      setLoading(false);
    };
    validateToken();
  }, [token, fetchRestaurantDetails]);

  const restaurantLogin = async (email, password) => {
    const res = await axios.post('/api/restaurant-auth/login', { email, password });
    const { token } = res.data;
    localStorage.setItem('restaurantAuthToken', token);
    const decoded = JSON.parse(atob(token.split('.')[1]));
    setRestaurantUser(decoded.account);
    // Fetch details right after login
    await fetchRestaurantDetails(decoded.account.restaurantId);
    setToken(token);
  };

  const restaurantLogout = () => {
    localStorage.removeItem('restaurantAuthToken');
    setRestaurantUser(null);
    setRestaurantDetails(null); // <-- Clear details on logout
    setToken(null);
  };

  const value = { restaurantUser, restaurantDetails, token, restaurantLogin, restaurantLogout, loading };

  return (
    <RestaurantAuthContext.Provider value={value}>
      {!loading && children}
    </RestaurantAuthContext.Provider>
  );
};

export const useRestaurantAuth = () => {
  return useContext(RestaurantAuthContext);
};