// client/src/context/CartContext.js
import React, { createContext, useReducer, useContext, useEffect } from 'react';

// 1. Define the initial state of the cart
const initialState = {
  // Try to get the cart from localStorage first, otherwise start with an empty array
  items: JSON.parse(localStorage.getItem('cartItems')) || [],
};

// 2. Create the reducer function to handle cart actions
const cartReducer = (state, action) => {
  let updatedItems;
  let existingItemIndex;
  let existingItem;

  switch (action.type) {
    case 'ADD_ITEM':
      existingItemIndex = state.items.findIndex(item => item._id === action.payload._id);
      existingItem = state.items[existingItemIndex];
      if (existingItem) {
        // If item exists, create a new item with updated quantity
        const updatedItem = { ...existingItem, qty: existingItem.qty + 1 };
        updatedItems = [...state.items]; // Create a new array
        updatedItems[existingItemIndex] = updatedItem;
      } else {
        // If it's a new item, add it to the cart with quantity 1
        updatedItems = [...state.items, { ...action.payload, qty: 1 }];
      }
      return { ...state, items: updatedItems };

    case 'REMOVE_ITEM':
      // Filter out the item with the matching id
      updatedItems = state.items.filter(item => item._id !== action.payload.id);
      return { ...state, items: updatedItems };

    case 'DECREASE_QTY':
      existingItemIndex = state.items.findIndex(item => item._id === action.payload.id);
      existingItem = state.items[existingItemIndex];
      // If quantity is exactly 1, remove the item completely
      if (existingItem.qty === 1) {
        updatedItems = state.items.filter(item => item._id !== action.payload.id);
      } else {
        // Otherwise, just decrease the quantity
        const updatedItem = { ...existingItem, qty: existingItem.qty - 1 };
        updatedItems = [...state.items];
        updatedItems[existingItemIndex] = updatedItem;
      }
      return { ...state, items: updatedItems };

    case 'CLEAR_CART':
      // Reset the items array to be empty
      return { ...state, items: [] };

    default:
      return state;
  }
};

// 3. Create the context
const CartContext = createContext();

// 4. Create the provider component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // This effect runs whenever the cart state changes, saving it to localStorage
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(state.items));
  }, [state.items]);

  // --- Helper functions to dispatch actions from our components ---
  const addItemToCart = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };
  const removeItemFromCart = (id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  };
  const decreaseItemQty = (id) => {
    dispatch({ type: 'DECREASE_QTY', payload: { id } });
  };
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  // The value that will be available to all consuming components
  const cartContextValue = {
    items: state.items,
    addItemToCart,
    removeItemFromCart,
    decreaseItemQty,
    clearCart,
  };

  return (
    <CartContext.Provider value={cartContextValue}>
      {children}
    </CartContext.Provider>
  );
};

// 5. Create a custom hook for easy access to the context
export const useCart = () => {
  return useContext(CartContext);
};