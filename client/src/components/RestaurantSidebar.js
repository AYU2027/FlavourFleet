// client/src/components/RestaurantSidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';

const RestaurantSidebar = () => {
  const activeLink = 'bg-blue-600 text-white';
  const normalLink = 'hover:bg-gray-200';

  return (
    <nav className="bg-white p-4 rounded-lg shadow-md">
      <ul className="space-y-2">
        <li>
          <NavLink to="/restaurant/dashboard" className={({isActive}) => `${isActive ? activeLink : normalLink} block w-full text-left px-4 py-2 rounded-lg`}>
            Orders
          </NavLink>
        </li>
        <li>
          <NavLink to="/restaurant/menu" className={({isActive}) => `${isActive ? activeLink : normalLink} block w-full text-left px-4 py-2 rounded-lg`}>
            Manage Menu
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
export default RestaurantSidebar;