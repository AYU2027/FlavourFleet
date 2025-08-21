import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';

const CartPage = () => {
  const { items, addItemToCart, decreaseItemQty, removeItemFromCart } = useCart();
  const { user } = useAuth();

  // --- Calculations ---
  const itemsPrice = items.reduce((acc, item) => acc + item.qty * item.price, 0);
  const totalPrice = itemsPrice;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Cart</h1>
      
      {items.length === 0 ? (
        // --- Empty Cart View ---
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-gray-600 text-xl">Your cart is currently empty.</p>
          <Link to="/restaurants" className="inline-block mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg">
            Browse Restaurants
          </Link>
        </div>
      ) : (
        // --- Cart with Items View ---
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* --- Items List --- */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md divide-y divide-gray-200">
            {items.map(item => (
              <div key={item._id} className="flex items-center justify-between py-4">
                <div className="flex items-center gap-4">
                  <img src={item.imageUrl} alt={item.name} className="w-20 h-20 rounded-lg object-cover"/>
                  <div>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-gray-600">${item.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-lg">
                    <button onClick={() => decreaseItemQty(item._id)} className="px-3 py-1 text-gray-700 hover:bg-gray-100"><FiMinus /></button>
                    <span className="px-4 font-semibold">{item.qty}</span>
                    <button onClick={() => addItemToCart(item)} className="px-3 py-1 text-gray-700 hover:bg-gray-100"><FiPlus /></button>
                  </div>
                  <button onClick={() => removeItemFromCart(item._id)} className="text-red-500 hover:text-red-700">
                    <FiTrash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* --- Order Summary --- */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <h2 className="text-2xl font-bold mb-4 border-b pb-4">Order Summary</h2>
              <div className="space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${itemsPrice.toFixed(2)}</span>
                </div>
              </div>
              <hr className="my-4" />
              <div className="flex justify-between font-bold text-xl">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              
              {/* --- Conditional Checkout Button --- */}
              {user ? (
                <Link 
                  to="/checkout" // <-- THIS IS THE KEY CHANGE
                  className="block text-center w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
                >
                  Proceed to Checkout
                </Link>
              ) : (
                <Link 
                  to="/login?redirect=/cart"
                  className="block text-center w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-lg"
                >
                  Login to Checkout
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;