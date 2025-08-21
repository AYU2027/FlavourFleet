import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  // You can find great, free-to-use background images on sites like Unsplash or Pexels.
  const heroStyle = {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1611315764615-3e788573f31e?q=80&w=701&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    // The negative margins counteract the padding from App.js to make the hero image full-width
    <div style={heroStyle} className="h-[calc(100vh-80px)] flex flex-col justify-center items-center text-white -m-4 md:-m-8">
      <div className="text-center p-4">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Healthy Food equals to Good Health</h1>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <Link 
            to="/restaurants" 
            className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
          >
            Order Now
          </Link>
          <Link 
            to="/restaurant/login" 
            className="w-full md:w-auto bg-white hover:bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
          >
            Restaurant Portal
          </Link>
          {/* This is the newly added button */}
          <Link 
            to="/partner-with-us" 
            className="w-full md:w-auto border-2 border-white hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;