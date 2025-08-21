import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'; 
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Alert from '../components/Alert';

const RestaurantPage = () => {
  const { id: restaurantId } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { addItemToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    const fetchRestaurantDetails = async () => {
      try {
        const response = await axios.get(`/api/restaurants/${restaurantId}`);
        setRestaurant(response.data.restaurant);
        setMenu(response.data.menu);
      } catch (err) {
        setError('Could not fetch restaurant details.');
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurantDetails();
  }, [restaurantId]);

  if (loading) return <p className="text-center text-gray-500">Loading menu...</p>;
  if (error) return <Alert message={error} type="error" />;

  return (
    <div>
      {/* --- Restaurant Header --- */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
        <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-64 object-cover" />
        <div className="p-6">
          <h1 className="text-4xl font-bold">{restaurant.name}</h1>
          <p className="text-lg text-gray-600 mt-2">{restaurant.cuisine}</p>
          <p className="text-gray-500 mt-1">{restaurant.address}</p>
        </div>
      </div>

      {/* --- Menu Section --- */}
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Menu</h2>
      <div className="space-y-4">
        {menu.map(item => (
          // --- REDESIGNED MENU ITEM CARD ---
          <div key={item._id} className="bg-white p-4 rounded-lg shadow-md flex items-center gap-4">
            {/* Image */}
            <img src={item.imageUrl} alt={item.name} className="w-24 h-24 md:w-32 md:h-32 rounded-lg object-cover" />
            
            {/* Details */}
            <div className="flex-grow">
              <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
              <p className="text-gray-600 text-sm mt-1">{item.description}</p>
              <p className="font-bold text-lg mt-2 text-green-600">${item.price.toFixed(2)}</p>
            </div>
            
            {/* Action Button */}
            <div className="ml-auto">
              { user ? (
                <button 
                  onClick={() => addItemToCart(item)} 
                  className="bg-orange-500 text-white font-semibold px-4 py-2 rounded-full hover:bg-orange-600 transition-colors duration-300"
                >
                  Add
                </button>
              ) : (
                <Link 
                  to="/login" 
                  className="bg-gray-400 text-white font-semibold px-4 py-2 rounded-full hover:bg-gray-500 transition-colors duration-300"
                >
                  Login to Order
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantPage;