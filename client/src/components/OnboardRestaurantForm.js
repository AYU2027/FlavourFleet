// client/src/components/OnboardRestaurantForm.js
import React, { useState } from 'react';
import axios from 'axios';
import { useAdminAuth } from '../context/AdminAuthContext';
import Alert from './Alert';

const OnboardRestaurantForm = () => {
  const [formData, setFormData] = useState({
    name: '', description: '', cuisine: '', address: '', contactNumber: '', imageUrl: '',
    managerEmail: '', managerPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const { token } = useAdminAuth();

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('/api/admin/restaurants', formData, config);
      setSuccess(`Restaurant "${formData.name}" onboarded successfully!`);
      // Clear the form
      setFormData({
        name: '', description: '', cuisine: '', address: '', contactNumber: '', imageUrl: '',
        managerEmail: '', managerPassword: '',
      });
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to onboard restaurant.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Onboard New Restaurant</h2>
      {error && <Alert message={error} type="error" />}
      {success && <Alert message={success} type="success" />}
      <form onSubmit={onSubmit} className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Restaurant Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Restaurant Name" name="name" value={formData.name} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
          <input type="text" placeholder="Cuisine Type (e.g., Italian)" name="cuisine" value={formData.cuisine} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <input type="text" placeholder="Full Address" name="address" value={formData.address} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
        <input type="text" placeholder="Contact Number" name="contactNumber" value={formData.contactNumber} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
        <input type="text" placeholder="Image URL" name="imageUrl" value={formData.imageUrl} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
        <textarea placeholder="Description" name="description" value={formData.description} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />

        <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 pt-4">Manager Account</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="email" placeholder="Manager's Email" name="managerEmail" value={formData.managerEmail} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
          <input type="password" placeholder="Temporary Password" name="managerPassword" value={formData.managerPassword} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg disabled:bg-gray-400">
          {loading ? 'Onboarding...' : 'Onboard Restaurant'}
        </button>
      </form>
    </div>
  );
};

export default OnboardRestaurantForm;