 "use client";

import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCartContext } from "@/context/CartContext";

function IconButton({ label, children, href = "#" }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
    >
      {children}
    </Link>
  );
}

function Icon({ name }) {
  const common = "h-5 w-5";
  if (name === "heart") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 21s-7-4.6-9.5-9A5.8 5.8 0 0 1 12 5.7 5.8 5.8 0 0 1 21.5 12c-2.5 4.4-9.5 9-9.5 9z" />
      </svg>
    );
  }
  if (name === "cart") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 6h15l-1.5 9h-12z" />
        <path d="M6 6 5 3H2" />
        <circle cx="9" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [navQuery, setNavQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { user, logout } = useAuth();
  const { cart } = useCartContext();

  const cartCount = cart ? cart.reduce((sum, item) => sum + item.qty, 0) : 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNavSearch = () => {
    if (navQuery.trim()) {
      router.push("/products?search=" + encodeURIComponent(navQuery.trim()));
      setNavQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-zinc-100">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-red-500 text-white">
            E
          </span>
          <span>Exclusive</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-zinc-700 md:flex dark:text-zinc-200">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">
            Home
          </Link>
          <Link href="/products" className="hover:text-zinc-900 dark:hover:text-white">
            Products
          </Link>
          <Link href="/cart" className="hover:text-zinc-900 dark:hover:text-white">
            Cart
          </Link>
        </nav>

        <div className="flex flex-1 items-center gap-3">
          <div className="relative w-full md:max-w-md">
            <Input 
              placeholder="Search products..." 
              className="pl-10 w-full"
              value={navQuery}
              onChange={(e) => setNavQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleNavSearch();
              }}
            />
            <span 
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              onClick={handleNavSearch}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3-3" />
              </svg>
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 md:hidden dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <IconButton label="Wishlist" href="#">
              <Icon name="heart" />
            </IconButton>
            <IconButton label="Cart" href="/cart">
              <span className="relative">
                <Icon name="cart" />
                {mounted && !(pathname === '/login' || pathname === '/register') && cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </span>
            </IconButton>
            <div className="hidden sm:block">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">Hello, {user.name}</span>
                  {user.role === 'admin' && (
                    <Link href="/admin" className="text-sm font-medium text-red-500 hover:underline">
                      Admin
                    </Link>
                  )}
                  <Button variant="outline" size="md" onClick={logout}>
                    Sign out
                  </Button>
                </div>
              ) : (
                <Link href="/login">
                  <Button variant="outline" size="md">
                    Sign in
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 md:hidden">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <nav className="flex flex-col gap-2 text-sm text-zinc-700 dark:text-zinc-200">
              <Link
                href="/"
                className="rounded-lg px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/products"
                className="rounded-lg px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                onClick={() => setMobileOpen(false)}
              >
                Products
              </Link>
              <Link
                href="/cart"
                className="rounded-lg px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                onClick={() => setMobileOpen(false)}
              >
                Cart
              </Link>
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link
                      href="/admin"
                      className="rounded-lg px-3 py-2 text-red-500 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                      onClick={() => setMobileOpen(false)}
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="rounded-lg px-3 py-2 text-left hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="rounded-lg px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign in
                </Link>
              )}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
