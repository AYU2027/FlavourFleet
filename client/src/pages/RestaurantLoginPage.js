// client/src/pages/RestaurantLoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRestaurantAuth } from '../context/RestaurantAuthContext';
import Alert from '../components/Alert';

const RestaurantLoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { restaurantLogin } = useRestaurantAuth();
  const navigate = useNavigate();

  const { email, password } = formData;
  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await restaurantLogin(email, password);
      navigate('/restaurant/dashboard'); // Redirect to the dashboard
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Restaurant Portal Login</h1>
        {error && <Alert message={error} type="error" />}
        <form onSubmit={onSubmit} className="space-y-4">
          <input type="email" placeholder="Email" name="email" value={email} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg disabled:bg-gray-400 transition-colors duration-300">
            {loading ? 'Logging In...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RestaurantLoginPage;