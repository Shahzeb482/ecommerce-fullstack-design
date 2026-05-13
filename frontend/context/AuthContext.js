'use client';

import { createContext, useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

const getSessionToken = () => {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem('token');
  } catch {
    return null;
  }
};

const setSessionToken = (jwt) => {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem('token', jwt);
  } catch {
    // ignore
  }
};

const clearSessionToken = () => {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem('token');
  } catch {
    // ignore
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  // Check if user is logged in.
  // Declared as a function (not const) so it's hoisted for the effect below.
  async function checkUserLoggedIn() {
    try {
      const token = getSessionToken();
      
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      const res = await fetch('http://localhost:5000/api/auth/me', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await res.json();

      if (res.ok && data.success) {
        localStorage.setItem('userId', data.user._id);
        setUser(data.user);
        if (typeof window !== 'undefined') window.dispatchEvent(new Event('cartUpdated'));
      } else {
        localStorage.removeItem('userId');
        clearSessionToken();
        setUser(null);
      }
    } catch (err) {
      localStorage.removeItem('userId');
      clearSessionToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkUserLoggedIn();
  }, []);

  // Register user
  const register = async ({ name, email, password }) => {
    setError(null);
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        return { success: true };
      } else {
        setError(data.message || 'Registration failed');
        return { success: false };
      }
    } catch (err) {
      setError('An error occurred during registration');
      return { success: false };
    }
  };

  // Login user
  const login = async ({ email, password }) => {
    setError(null);
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        // Store JWT in sessionStorage so it clears on full browser close,
        // but persists across refresh (F5).
        setSessionToken(data.token);
        localStorage.setItem('userId', data.user._id);
        setUser(data.user);
        if (typeof window !== 'undefined') window.dispatchEvent(new Event('cartUpdated'));
        router.push('/');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred during login');
    }
  };

  // Logout user
  const logout = () => {
    try {
      localStorage.removeItem('userId');
    } catch {
      // ignore
    }
    clearSessionToken();
    setUser(null); // reset user state
    router.push('/login');
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        register,
        login,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
