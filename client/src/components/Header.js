import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// --- Context Hooks ---
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useRestaurantAuth } from '../context/RestaurantAuthContext';
import { useAdminAuth } from '../context/AdminAuthContext';

// --- Icons ---
import { FaUtensils } from 'react-icons/fa';
import { FiShoppingCart, FiUser, FiLogOut, FiList, FiGrid, FiShield } from 'react-icons/fi';

const Header = () => {
  // Get state from all relevant contexts
  const { user, logout: customerLogout } = useAuth();
  const { restaurantUser, restaurantDetails, restaurantLogout } = useRestaurantAuth();
  const { adminUser, adminLogout } = useAdminAuth();
  const { items } = useCart();
  const navigate = useNavigate();
  
  const cartItemCount = items.reduce((count, item) => count + item.qty, 0);

  // --- RENDER LOGIC ---
  // The header will now render a different UI based on who is logged in.
  // The priority is: Admin > Restaurant > Customer.

  // 1. RENDER ADMIN HEADER
  if (adminUser) {
    return (
      <header className="bg-slate-800 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <Link to="/admin/dashboard" className="flex items-center gap-3 text-2xl font-bold">
            <FiShield className="text-yellow-400" />
            <span>FlavorFleet <span className="font-light text-yellow-400">Admin</span></span>
          </Link>
          <div className="flex items-center space-x-4">
            <span>Welcome, {adminUser.name}</span>
            <button 
              onClick={() => { adminLogout(); navigate('/admin/login'); }} 
              className="flex items-center space-x-2 hover:text-yellow-400 transition-colors duration-300"
            >
              <FiLogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>
    );
  }

  // 2. RENDER RESTAURANT HEADER
  if (restaurantUser) {
    return (
      <header className="bg-indigo-700 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <div className="flex items-center space-x-4">
            {restaurantDetails?.imageUrl && (
              <img src={restaurantDetails.imageUrl} alt={restaurantDetails.name} className="h-10 w-10 rounded-full object-cover border-2 border-indigo-400"/>
            )}
            <Link to="/restaurant/dashboard" className="text-xl font-bold">
              {restaurantDetails?.name || 'Restaurant Portal'}
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link to="/restaurant/dashboard" className="flex items-center space-x-2 hover:text-indigo-200 transition-colors duration-300">
              <FiGrid size={20} />
              <span>Dashboard</span>
            </Link>
            <button 
              onClick={() => { restaurantLogout(); navigate('/restaurant/login'); }} 
              className="flex items-center space-x-2 hover:text-indigo-200 transition-colors duration-300"
            >
              <FiLogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>
    );
  }

  // 3. RENDER DEFAULT CUSTOMER / GUEST HEADER
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-orange-500">
          <FaUtensils />
          <span>FlavorFleet</span>
        </Link>
        <nav className="flex items-center space-x-4 md:space-x-6">
          <Link to="/restaurants" className="hidden md:inline text-gray-600 hover:text-orange-500 transition-colors duration-300">
            Restaurants
          </Link>
          <Link to="/cart" className="relative text-gray-600 hover:text-orange-500 transition-colors duration-300">
            <FiShoppingCart size={24} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link to="/my-orders" className="hidden md:flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors duration-300">
                <FiList size={20} />
                <span>My Orders</span>
              </Link>
              <button onClick={() => { customerLogout(); navigate('/login'); }} className="hidden md:flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors duration-300">
                <FiLogOut size={20} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hidden md:inline text-gray-600 hover:text-orange-500 transition-colors duration-300">
                Login
              </Link>
              <Link to="/register" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;