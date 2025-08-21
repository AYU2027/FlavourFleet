import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import Alert from '../components/Alert';

const AdminLoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const { adminLogin } = useAdminAuth();
  const navigate = useNavigate();

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await adminLogin(formData.email, formData.password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="flex justify-center items-center">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Admin Portal</h1>
        {error && <Alert message={error} type="error" />}
        <form onSubmit={onSubmit} className="space-y-4">
          <input type="email" placeholder="Admin Email" name="email" onChange={onChange} required className="w-full px-4 py-2 border rounded-lg"/>
          <input type="password" placeholder="Password" name="password" onChange={onChange} required className="w-full px-4 py-2 border rounded-lg"/>
          <button type="submit" className="w-full bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded-lg">Login</button>
        </form>
      </div>
    </div>
  );
};
export default AdminLoginPage;