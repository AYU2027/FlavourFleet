// client/src/components/CheckoutForm.js
import React, { useState } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CheckoutForm = ({ totalPrice }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const { items, clearCart } = useCart();
  const { user } = useAuth();
  
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsLoading(true);

    // 1. Confirm the payment with Stripe
    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // You can redirect to an order success page here
        return_url: `${window.location.origin}/my-orders`,
      },
      redirect: 'if_required', // Important: prevents immediate redirect
    });
    
    // 2. Handle payment result
    if (stripeError) {
      setMessage(stripeError.message);
      setIsLoading(false);
      return;
    }

    if (paymentIntent && paymentIntent.status === 'succeeded') {
      // 3. If payment is successful, create the order in our database
      try {
        const orderData = {
          restaurant: items[0]?.restaurant,
          orderItems: items.map(item => ({
            name: item.name, qty: item.qty, price: item.price, imageUrl: item.imageUrl, foodItem: item._id,
          })),
          totalAmount: totalPrice,
          deliveryAddress: user.addresses?.[0] || '123 Main St, Anytown',
        };

        await axios.post('/api/orders', orderData);
        
        clearCart();
        navigate('/my-orders'); // Redirect to order history

      } catch (orderError) {
        setMessage("Payment succeeded, but failed to save your order. Please contact support.");
      }
    } else {
      setMessage("An unexpected error occurred.");
    }

    setIsLoading(false);
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <PaymentElement id="payment-element" />
      <button disabled={isLoading || !stripe || !elements} id="submit" className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg disabled:bg-gray-400">
        <span id="button-text">
          {isLoading ? <div className="spinner" id="spinner"></div> : `Pay $${totalPrice.toFixed(2)}`}
        </span>
      </button>
      {message && <div id="payment-message" className="text-red-500 mt-2 text-center">{message}</div>}
    </form>
  );
};

export default CheckoutForm;