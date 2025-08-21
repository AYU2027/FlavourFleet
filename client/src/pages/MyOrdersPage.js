import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Alert from '../components/Alert';
import { useAuth } from '../context/AuthContext';

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const { data } = await axios.get('/api/orders/myorders');
        setOrders(data);
      } catch (err) {
        setError('Could not fetch your orders. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  if (loading) return <p className="text-center text-gray-500">Loading your orders...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>
      {error && <Alert message={error} type="error" />}
      
      {orders.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-600">You have no past orders.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order._id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex flex-wrap justify-between items-center border-b pb-4 mb-4 gap-2">
                <div>
                  <p className="text-sm text-gray-500">Order ID: {order._id}</p>
                  <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">${order.totalAmount.toFixed(2)}</p>
                  <span className="text-sm font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{order.orderStatus}</span>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-700">Items Ordered:</h4>
                {/* --- UPDATED JSX TO SHOW IMAGES --- */}
                {order.orderItems.map(item => (
                  <div key={item.foodItem || item._id} className="flex items-center gap-4 pl-4">
                    {/* Render image if URL exists, otherwise a placeholder */}
                    <img 
                      src={item.imageUrl || 'https://via.placeholder.com/150'} 
                      alt={item.name} 
                      className="w-16 h-16 rounded-md object-cover"
                    />
                    <div className="flex-grow flex justify-between items-center">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-500">Quantity: {item.qty}</p>
                      </div>
                      <span className="font-semibold">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;