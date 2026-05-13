'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    let token = null;
    try {
      token = window.sessionStorage.getItem('token');
    } catch {
      token = null;
    }

    // No token: force login immediately (app start / full browser reopen).
    if (!token) {
      router.push('/login');
      return;
    }

    // Token exists, but user not resolved/valid -> force login after auth check completes.
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
}
