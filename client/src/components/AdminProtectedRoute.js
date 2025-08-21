import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

const AdminProtectedRoute = () => {
  const { adminUser, loading } = useAdminAuth();
  if (loading) return <div>Loading Admin Session...</div>;
  return adminUser ? <Outlet /> : <Navigate to="/admin/login" replace />;
};
export default AdminProtectedRoute;