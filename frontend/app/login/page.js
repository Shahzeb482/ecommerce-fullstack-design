'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const { login, error, loading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const msg = sessionStorage.getItem('registerSuccess');
    if (msg) {
      setSuccessMessage(msg);
      sessionStorage.removeItem('registerSuccess');
    }
  }, []);

  useEffect(() => {
    if (user && !loading) {
      router.push('/');
    }
  }, [user, loading, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login({ email, password });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <div className="hidden w-1/2 bg-[#CBE4E8] lg:flex lg:items-center lg:justify-center lg:p-12">
          <img
            src="/images/auth-illustration.png"
            alt="Shopping illustration"
            className="w-full max-w-[520px] object-contain"
          />
        </div>

        <div className="flex w-full flex-1 items-center justify-center px-6 py-12 lg:w-1/2 lg:px-12">
          <div className="w-full max-w-sm">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Log in to Exclusive</h1>
            <p className="mt-2 text-sm text-zinc-500">Enter your details below</p>

            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              {successMessage && (
                <div className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800" role="alert">
                  {successMessage}
                </div>
              )}
              {error && (
                <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="email" className="sr-only">
                  Email or Phone Number
                </label>
                <input
                  id="email"
                  name="email"
                  type="text"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email or Phone Number"
                  className="w-full border-0 border-b border-zinc-300 bg-transparent py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-500 focus:outline-none focus:ring-0"
                />
              </div>

              <div>
                <label htmlFor="password" className="sr-only">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full border-0 border-b border-zinc-300 bg-transparent py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-500 focus:outline-none focus:ring-0"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center rounded-md bg-red-500 px-8 py-2.5 text-sm font-semibold text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  Log In
                </button>

                <Link href="/forgot-password" className="text-sm text-zinc-700 hover:text-zinc-900">
                  Forgot Password?
                </Link>
              </div>
            </form>

            <p className="mt-8 text-sm text-zinc-600">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="font-medium text-zinc-900 hover:text-red-600">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
