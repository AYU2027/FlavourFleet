// client/src/pages/PartnerPage.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Alert from '../components/Alert';

const PartnerPage = () => {
  const [formData, setFormData] = useState({
    restaurantName: '',
    ownerName: '',
    email: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // Send data to the new public endpoint we created
      await axios.post('/api/public/partner-request', formData);
      setSubmitted(true);
    } catch (err) {
      setError("There was an error submitting your request. Please try again later.");
      console.error("Failed to submit request", err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex justify-center items-center">
        <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg text-center">
          <h1 className="text-3xl font-bold text-green-600 mb-4">Thank You!</h1>
          <p className="text-gray-700">Your request has been submitted. Our team will review your information and get in touch with you shortly to begin the onboarding process.</p>
          <Link to="/" className="inline-block mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center">
      <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Partner With YumExpress</h1>
        <p className="text-center text-gray-600 mb-6">Join our network and reach more customers than ever before.</p>
        {error && <Alert message={error} type="error" />}
        <form onSubmit={onSubmit} className="space-y-4">
          <input type="text" placeholder="Restaurant Name" name="restaurantName" value={formData.restaurantName} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          <input type="text" placeholder="Your Full Name" name="ownerName" value={formData.ownerName} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          <input type="email" placeholder="Business Email" name="email" value={formData.email} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          <input type="tel" placeholder="Phone Number" name="phone" value={formData.phone} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
          <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 disabled:bg-gray-400">
            {loading ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PartnerPage;