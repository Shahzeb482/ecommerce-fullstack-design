import Link from "next/link";
import { SendHorizontal } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-white py-12 px-6 mt-16">
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5 max-w-7xl mx-auto">
        <div className="space-y-3">
          <Link href="/" className="text-xl font-bold">
            Exclusive
          </Link>
          <p className="font-semibold mt-4">Subscribe</p>
          <p className="text-sm text-zinc-400">Get 10% off your first order</p>
          <div className="mt-3 flex w-full">
            <input
              placeholder="Enter your email"
              className="bg-transparent border border-zinc-600 rounded-l-lg px-3 py-2 text-sm outline-none w-full"
            />
            <button
              type="button"
              className="bg-white text-black px-3 py-2 rounded-r-lg"
              aria-label="Submit email"
            >
              <SendHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold mb-3">Support</h4>
          <div className="space-y-2 text-sm text-zinc-400">
            <p>Islamabad, Pakistan.</p>
            <p>exclusive@gmail.com</p>
            <p>+880-1234-5678</p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold mb-3">Account</h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li>
              <Link href="#" className="hover:text-white">
                My Account
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                Login / Register
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                Wishlist
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-white">
                Shop
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold mb-3">Quick Link</h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li>
              <Link href="#" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                Terms Of Use
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold mb-3">Download App</h4>
          <p className="text-xs text-zinc-400">Save $3 with App New User Only</p>
          <div className="mt-2 space-y-2">
            <button
              type="button"
              className="w-full border border-zinc-600 rounded-lg px-3 py-2 text-xs text-zinc-200 hover:text-white"
            >
              Get it on Google Play
            </button>
            <button
              type="button"
              className="w-full border border-zinc-600 rounded-lg px-3 py-2 text-xs text-zinc-200 hover:text-white"
            >
              Download on the App Store
            </button>
          </div>
          <div className="mt-4 flex gap-4">
            <span className="text-zinc-400 hover:text-white cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </span>
            <span className="text-zinc-400 hover:text-white cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </span>
            <span className="text-zinc-400 hover:text-white cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
            </span>
            <span className="text-zinc-400 hover:text-white cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 mt-10 pt-6">
        <p className="text-sm text-zinc-500 text-center">
          © Copyright Rimel 2022. All right reserved
        </p>
      </div>
    </footer>
  );
}

