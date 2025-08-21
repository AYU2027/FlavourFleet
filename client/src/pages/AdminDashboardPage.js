import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAdminAuth } from '../context/AdminAuthContext';
import OnboardRestaurantForm from '../components/OnboardRestaurantForm';
import Alert from '../components/Alert'; // It's good practice to import Alert for potential errors

const AdminDashboardPage = () => {
  // --- STATE MANAGEMENT ---
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]); // <-- 1. ADD STATE FOR PARTNERSHIP REQUESTS
  const [recentOrders, setRecentOrders] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { token } = useAdminAuth();

  // --- DATA FETCHING ---
  const fetchData = useCallback(async () => {
    setLoading(true);
    const config = { headers: { Authorization: `Bearer ${token}` } };
    try {
      // Fetch all data in parallel, including the new partner-requests endpoint
      const [statsRes, ordersRes, restaurantsRes, requestsRes] = await Promise.all([
        axios.get('/api/admin/stats', config),
        axios.get('/api/admin/orders', config),
        axios.get('/api/admin/restaurants', config),
        axios.get('/api/admin/partner-requests', config), // <-- 2. FETCH THE NEW DATA
      ]);
      setStats(statsRes.data);
      setRecentOrders(ordersRes.data.slice(0, 5));
      setAllRestaurants(restaurantsRes.data);
      setRequests(requestsRes.data); // <-- 3. SET THE STATE FOR REQUESTS
    } catch (err) {
      setError("Failed to fetch admin data. Please try refreshing the page.");
      console.error("Failed to fetch admin data", err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) return <p className="text-center text-gray-500 text-lg">Loading Admin Dashboard...</p>;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
      {error && <Alert message={error} type="error" />}

      {/* --- STATS CARDS --- */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h2 className="text-4xl font-bold text-blue-600">{stats.users}</h2>
            <p className="text-gray-500">Total Customers</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h2 className="text-4xl font-bold text-green-600">{stats.restaurants}</h2>
            <p className="text-gray-500">Total Restaurants</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h2 className="text-4xl font-bold text-red-600">{stats.orders}</h2>
            <p className="text-gray-500">Total Orders</p>
          </div>
        </div>
      )}

      {/* --- PENDING PARTNERSHIP REQUESTS TABLE --- */}
      {/* 4. ADD THE NEW UI COMPONENT */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Pending Partnership Requests</h2>
        {requests.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th className="px-4 py-3">Restaurant Name</th>
                  <th className="px-4 py-3">Owner Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Date Submitted</th>
                </tr>
              </thead>
              <tbody>
                {requests.map(req => (
                  <tr key={req._id} className="bg-white border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{req.restaurantName}</td>
                    <td className="px-4 py-3">{req.ownerName}</td>
                    <td className="px-4 py-3">{req.email}</td>
                    <td className="px-4 py-3">{req.phone}</td>
                    <td className="px-4 py-3">{new Date(req.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No new partnership requests found.</p>
        )}
      </div>

      {/* --- ONBOARD RESTAURANT FORM --- */}
      <OnboardRestaurantForm />

      {/* --- OTHER DATA TABLES --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th className="px-4 py-2">Customer</th>
                  <th className="px-4 py-2">Restaurant</th>
                  <th className="px-4 py-2">Total</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order._id} className="bg-white border-b">
                    <td className="px-4 py-2">{order.customer?.name || 'N/A'}</td>
                    <td className="px-4 py-2">{order.restaurant?.name || 'N/A'}</td>
                    <td className="px-4 py-2">${order.totalAmount.toFixed(2)}</td>
                    <td className="px-4 py-2">{order.orderStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">All Restaurants</h2>
          <div className="overflow-x-auto max-h-96">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Cuisine</th>
                </tr>
              </thead>
              <tbody>
                {allRestaurants.map(r => (
                  <tr key={r._id} className="bg-white border-b">
                    <td className="px-4 py-2 font-medium">{r.name}</td>
                    <td className="px-4 py-2">{r.cuisine}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;