'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SearchModal from './SearchModal';
import MobileNav from './MobileNav';

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const pathname = usePathname();

  const navigationItems = [
    { name: 'Clothing', href: '/clothing' },
    { name: 'Footwear', href: '/footwear' },
    { name: 'Accessories', href: '/accessories' },
    { name: 'Grooming', href: '/grooming' }
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-purple-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Layout */}
          <div className="hidden md:grid grid-cols-3 items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="pg-heading text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                GentsLabel
              </Link>
            </div>
            
            {/* Navigation - Centered */}
            <nav className="flex justify-center space-x-8">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.name}
                    href={item.href} 
                    className={`font-medium pg-transition ${
                      isActive 
                        ? 'text-purple-600 border-b-2 border-purple-600' 
                        : 'text-purple-500 hover:text-purple-700'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>
            
            {/* Actions */}
            <div className="flex items-center justify-end space-x-2">
              {/* Search Button */}
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="text-purple-500 hover:text-purple-700 pg-transition p-2 rounded-full hover:bg-purple-100"
                aria-label="Open search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden flex items-center justify-between h-16 px-2">
            {/* Logo - Left */}
            <div className="flex-shrink-0">
              <Link href="/" className="pg-heading text-lg font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                GentsLabel
              </Link>
            </div>
            
            {/* Actions - Right */}
            <div className="flex items-center space-x-3">
              {/* Search Button */}
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="text-purple-500 hover:text-purple-700 pg-transition p-2 rounded-full hover:bg-purple-100"
                aria-label="Open search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              
              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
                className="text-purple-600 bg-purple-100 hover:bg-purple-200 border-2 border-purple-300 hover:border-purple-400 pg-transition p-2 rounded-xl"
                aria-label="Open mobile menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <MobileNav 
        isOpen={isMobileNavOpen} 
        onClose={() => setIsMobileNavOpen(false)}
        onSearchOpen={() => setIsSearchOpen(true)}
      />

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}