// client/src/components/RestaurantProtectedRoute.js
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useRestaurantAuth } from '../context/RestaurantAuthContext';

const RestaurantProtectedRoute = () => {
  const { restaurantUser, loading } = useRestaurantAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return restaurantUser ? <Outlet /> : <Navigate to="/restaurant/login" replace />;
};

export default RestaurantProtectedRoute;