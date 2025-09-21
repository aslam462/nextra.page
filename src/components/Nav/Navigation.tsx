'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { text: 'Home', path: '/' },
  { text: 'About', path: '/about' },
  { text: 'Products', path: '/products' },
  { text: 'Login', path: '/login' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav style={{ backgroundColor: '#0c1816ff' }} className="mx-auto p-6">
      <div className="container flex flex-wrap items-center justify-between mx-auto">
        {/* Navbar Brand / Logo */}
        <Link
          href="/"
          className="flex items-center pl-3 whitespace-nowrap text-white font-montserrat transition-colors duration-300 hover:text-emerald-400"
        >
          <h1 className="text-3xl font-extrabold tracking-tight">Nextra</h1>
        </Link>

        {/* Mobile Menu Toggle */}
        <input
          type="checkbox"
          id="menu-toggle"
          className="hidden"
          aria-controls="navbarNav"
          aria-expanded="false"
        />
        <label
          htmlFor="menu-toggle"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-300 rounded-lg md:hidden hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-700"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </label>

        {/* Main Navigation Links */}
        <div className="hidden w-full md:block md:w-auto" id="navbarNav">
          <ul className="font-medium flex flex-col gap-6 p-4 md:p-0 mt-4 rounded-lg bg-zinc-800 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-transparent md:items-center">
            {navItems.map((item, i) => (
              <li key={i}>
                <Link
                  href={item.path}
                  className={
                    item.path === pathname
                      ? 'text-emerald-400'
                      : 'text-white block py-2 px-3 rounded md:bg-transparent md:p-0'
                  }
                  aria-current={item.path === pathname ? 'page' : undefined}
                >
                  {item.text}
                </Link>
              </li>
            ))}

            {/* Cart Icon */}
            <li>
              <Link
                href="/cart"
                className="relative block py-2 px-3 text-gray-200 rounded hover:bg-zinc-700 md:hover:bg-transparent md:border-0 md:hover:text-blue-400 md:p-0"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="mt-4 h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                  />
                </svg>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
