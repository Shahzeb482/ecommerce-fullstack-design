'use client';

import { createContext, useReducer, useEffect, useContext, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';

const CartContext = createContext();

const initialState = [];

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingIdx = state.findIndex((item) => item._id === action.payload._id);
      if (existingIdx >= 0) {
        const newState = [...state];
        newState[existingIdx].qty += action.payload.qty || 1;
        return newState;
      }
      return [...state, { ...action.payload, qty: action.payload.qty || 1 }];
    }
    case 'REMOVE_FROM_CART':
      return state.filter((item) => item._id !== action.payload);
    case 'UPDATE_QUANTITY': {
      const { id, qty } = action.payload;
      if (qty <= 0) {
        return state.filter((item) => item._id !== id);
      }
      return state.map((item) => 
        item._id === id ? { ...item, qty } : item
      );
    }
    case 'CLEAR_CART':
      return [];
    case 'REHYDRATE':
      return action.payload;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { user } = useAuth();
  const loadedForUser = useRef(null);

  // Rehydrate on mount or user login
  useEffect(() => {
    if (user && user._id) {
      try {
        const saved = localStorage.getItem(`cart_${user._id}`);
        const initial = saved ? JSON.parse(saved) : [];
        dispatch({ type: 'REHYDRATE', payload: initial });
      } catch {
        dispatch({ type: 'REHYDRATE', payload: [] });
      }
      loadedForUser.current = user._id;
    } else {
      loadedForUser.current = null;
    }
  }, [user]);

  // Sync to localStorage on state changes
  useEffect(() => {
    if (user && user._id && loadedForUser.current === user._id) {
      const key = `cart_${user._id}`;
      localStorage.setItem(key, JSON.stringify(state));
    }
  }, [state, user]);

  return (
    <CartContext.Provider value={{ cart: state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCartContext = () => useContext(CartContext);
