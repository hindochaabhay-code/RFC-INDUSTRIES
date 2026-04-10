import Link from 'next/link';
import { useState } from 'react';

/**
 * Global Navigation Bar Component
 * 
 * Implements a responsive navigation bar using Tailwind CSS. 
 * Includes a hamburger menu for mobile form-factors controlled by local state.
 * 
 * @component
 */
export default function Navbar() {
  // Local state to toggle the mobile dropdown menu mapping
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-black text-industrial-dark tracking-tighter">RFC <span className="text-industrial-accent">Industries</span></span>
            </Link>
          </div>
          <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
            <Link href="/" className="text-gray-600 hover:text-industrial-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</Link>
            <Link href="/about" className="text-gray-600 hover:text-industrial-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">About</Link>
            <Link href="/products" className="text-gray-600 hover:text-industrial-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">Products</Link>
            <Link href="/infrastructure" className="text-gray-600 hover:text-industrial-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">Infrastructure</Link>
            <Link href="/quality" className="text-gray-600 hover:text-industrial-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">Quality</Link>
            <Link href="/clients" className="text-gray-600 hover:text-industrial-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">Clients</Link>
            <Link href="/contact" className="btn-primary ml-4">Get Quote</Link>
          </div>
          {/* Mobile Hamburger Button - Only visible on sm/md screens */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none">
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 shadow-lg">
            <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-industrial-accent hover:bg-gray-50">Home</Link>
            <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-industrial-accent hover:bg-gray-50">About</Link>
            <Link href="/products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-industrial-accent hover:bg-gray-50">Products</Link>
            <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-industrial-accent font-bold">Contact Us</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
