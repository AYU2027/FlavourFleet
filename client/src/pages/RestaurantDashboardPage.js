import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useRestaurantAuth } from '../context/RestaurantAuthContext';
import Alert from '../components/Alert';
import RestaurantSidebar from '../components/RestaurantSidebar';

const RestaurantDashboardPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token } = useRestaurantAuth();

  // useCallback prevents the function from being recreated on every render,
  // which is good practice when it's a dependency of useEffect.
  const fetchOrders = useCallback(async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data } = await axios.get('/api/restaurant-dashboard/orders', config);
      setOrders(data);
    } catch (err) {
      setError('Could not fetch orders.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token, fetchOrders]);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data: updatedOrder } = await axios.put(
        `/api/restaurant-dashboard/orders/${orderId}/status`,
        { status: newStatus },
        config
      );
      
      // Update the order in our local state to instantly reflect the change on the UI
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order._id === orderId ? updatedOrder : order
        )
      );
    } catch (err) {
      setError('Failed to update order status.');
    }
  };
  
  // A small helper component to determine which button to show based on the current status
  const OrderStatusButtons = ({ order }) => {
    const statusActions = {
      'Placed': 'Accepted',
      'Accepted': 'Preparing',
      'Preparing': 'Out for Delivery',
      'Out for Delivery': 'Delivered',
    };
    
    const nextStatus = statusActions[order.orderStatus];
    if (!nextStatus) return null; // If status is 'Delivered' or 'Cancelled', show no button

    const statusTextMap = {
      'Accepted': 'Accept Order',
      'Preparing': 'Mark as Preparing',
      'Out for Delivery': 'Mark as Out for Delivery',
      'Delivered': 'Mark as Delivered',
    };

    return (
      <button 
        onClick={() => handleStatusUpdate(order._id, nextStatus)}
        className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
      >
        {statusTextMap[nextStatus]}
      </button>
    );
  };
  
  if (loading) return <p>Loading orders...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Sidebar Column */}
      <div className="md:col-span-1">
        <RestaurantSidebar />
      </div>

      {/* Main Content Column */}
      <div className="md:col-span-3">
        <h1 className="text-3xl font-bold mb-6">Incoming Orders</h1>
        {error && <Alert message={error} type="error" />}
        <div className="space-y-6">
          {orders.length > 0 ? (
            orders.map(order => (
              <div key={order._id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex flex-wrap justify-between items-start border-b pb-4 mb-4 gap-4">
                  <div>
                    {/* FIX: Use optional chaining (?.) to prevent crashes if customer is missing */}
                    <p className="font-semibold text-lg">Customer: {order.customer?.name || 'N/A'}</p>
                    <p className="text-sm text-gray-600">Contact: {order.customer?.phone || 'N/A'}</p>
                    <p className="text-xs text-gray-500 mt-1">Order ID: {order._id}</p>
                    <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-xl">${order.totalAmount.toFixed(2)}</p>
                    <span className="text-sm font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{order.orderStatus}</span>
                  </div>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Items:</h4>
                  {/* FIX: Check if orderItems exists and is not empty before mapping */}
                  {order.orderItems && order.orderItems.length > 0 ? (
                    order.orderItems.map(item => (
                      // Use foodItem ID for key if available, otherwise subdocument _id
                      <p key={item.foodItem || item._id} className="text-gray-700">
                        {item.name} x {item.qty}
                      </p>
                    ))
                  ) : (
                    <p className="text-gray-500">No items found in this order.</p>
                  )}
                </div>
                <OrderStatusButtons order={order} />
              </div>
            ))
          ) : (
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <p className="text-gray-500">No new orders found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDashboardPage;