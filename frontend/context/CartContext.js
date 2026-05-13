'use client';

import { createContext, useReducer, useEffect, useContext, useState } from 'react';

const CartContext = createContext();

/** Same token source as AuthContext — JWT is in sessionStorage, not readable from cookies (httpOnly). */
const getUserFromSessionToken = () => {
  if (typeof window === 'undefined') return null;
  try {
    const token = window.sessionStorage.getItem('token');
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    const id = payload.id || payload._id;
    if (!id) return null;
    return { id, role: payload.role };
  } catch {
    return null;
  }
};

const initialState = { cartItems: [] };

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingIdx = state.cartItems.findIndex((item) => item._id === action.payload._id);
      if (existingIdx >= 0) {
        const newState = [...state.cartItems];
        newState[existingIdx].qty += action.payload.qty || 1;
        return { ...state, cartItems: newState };
      }
      return { ...state, cartItems: [...state.cartItems, { ...action.payload, qty: action.payload.qty || 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cartItems: state.cartItems.filter((item) => item._id !== action.payload) };
    case 'UPDATE_QUANTITY': {
      const { id, qty } = action.payload;
      if (qty <= 0) {
        return { ...state, cartItems: state.cartItems.filter((item) => item._id !== id) };
      }
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item._id === id ? { ...item, qty } : item
        )
      };
    }
    case 'CLEAR_CART':
      return { ...state, cartItems: [] };
    case 'SET_CART':
      return { ...state, cartItems: action.payload };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, [], () => {
    // Runs once on mount — load cart for current user from localStorage
    const sessionUser = getUserFromSessionToken();
    if (!sessionUser) return initialState;
    const key = `cart_${sessionUser.id}`;
    try {
      const saved = localStorage.getItem(key);
      return { cartItems: saved ? JSON.parse(saved) : [] };
    } catch {
      return initialState;
    }
  });

  const cartItems = state.cartItems;

  // cartKey is now REACTIVE — updates when user logs in or out
  const [cartKey, setCartKey] = useState(() => {
    const sessionUser = getUserFromSessionToken();
    return sessionUser ? `cart_${sessionUser.id}` : null;
  });

  // Listen for login/logout events and update cartKey reactively
  useEffect(() => {
    const handleAuthChange = () => {
      const sessionUser = getUserFromSessionToken();
      const newKey = sessionUser ? `cart_${sessionUser.id}` : null;
      setCartKey(newKey);

      if (newKey) {
        // Load this user's cart from localStorage
        try {
          const saved = localStorage.getItem(newKey);
          dispatch({ type: 'SET_CART', payload: saved ? JSON.parse(saved) : [] });
        } catch {
          dispatch({ type: 'SET_CART', payload: [] });
        }
      } else {
        // User logged out — clear cart from memory only
        dispatch({ type: 'SET_CART', payload: [] });
      }
    };

    window.addEventListener('cartUpdated', handleAuthChange);
    return () => window.removeEventListener('cartUpdated', handleAuthChange);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cartKey) {
      try {
        localStorage.setItem(cartKey, JSON.stringify(cartItems));
      } catch {
        // fail silently
      }
    }
  }, [cartItems, cartKey]);

  return (
    <CartContext.Provider value={{ cart: state.cartItems, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCartContext = () => useContext(CartContext);