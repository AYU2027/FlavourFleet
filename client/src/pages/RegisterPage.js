import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { name, email, phone, password, confirmPassword } = formData;
  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      await axios.post('/api/auth/register', { name, email, phone, password });
      setLoading(false);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed.');
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Create Account</h1>
        {error && <Alert message={error} type="error" />}
        {success && <Alert message="Registration successful! You can now log in." type="success" />}
        <form onSubmit={onSubmit} className="space-y-4">
          <input type="text" placeholder="Name" name="name" value={name} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          <input type="email" placeholder="Email" name="email" value={email} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          <input type="text" placeholder="Phone" name="phone" value={phone} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} minLength="6" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          <input type="password" placeholder="Confirm Password" name="confirmPassword" value={confirmPassword} onChange={onChange} minLength="6" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg disabled:bg-gray-400 transition-colors duration-300">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="text-center text-gray-600 mt-4">
          Already have an account? <Link to="/login" className="text-red-600 hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;