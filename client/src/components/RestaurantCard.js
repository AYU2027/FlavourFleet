import React from 'react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurants/${restaurant._id}`} className="block">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out">
        <img className="w-full h-48 object-cover" src={restaurant.imageUrl} alt={restaurant.name} />
        <div className="p-4">
          <h3 className="text-xl font-bold mb-2">{restaurant.name}</h3>
          <p className="text-gray-600">{restaurant.cuisine}</p>
          <p className="text-sm text-gray-500 mt-2">{restaurant.address}</p>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;