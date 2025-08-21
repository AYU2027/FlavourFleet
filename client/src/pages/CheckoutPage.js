// client/src/pages/CheckoutPage.js
import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import axios from 'axios';
import CheckoutForm from '../components/CheckoutForm'; // We will create this next
import { useCart } from '../context/CartContext';
import { useLocation } from 'react-router-dom';

// Load your Stripe publishable key from .env (React requires the REACT_APP_ prefix)
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

const CheckoutPage = () => {
  const [clientSecret, setClientSecret] = useState('');
  const { items } = useCart();
  const location = useLocation();

  const totalPrice = items.reduce((acc, item) => acc + item.qty * item.price, 0);

  useEffect(() => {
    // Create PaymentIntent as soon as the page loads
    const createPaymentIntent = async () => {
      try {
        const { data } = await axios.post('/api/payments/create-payment-intent', {
          // Convert total to cents for Stripe
          amount: Math.round(totalPrice * 100),
        });
        setClientSecret(data.clientSecret);
      } catch (error) {
        console.error("Error creating payment intent", error);
      }
    };

    if (totalPrice > 0) {
      createPaymentIntent();
    }
  }, [totalPrice]);

  const appearance = { theme: 'stripe' };
  const options = { clientSecret, appearance };

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Checkout</h1>
      {clientSecret && (
        <Elements options={options} stripe={stripePromise}>
          {/* Pass the total price to the form */}
          <CheckoutForm totalPrice={totalPrice} />
        </Elements>
      )}
    </div>
  );
};

export default CheckoutPage;