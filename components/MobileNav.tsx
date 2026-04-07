'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onSearchOpen: () => void;
}

export default function MobileNav({ isOpen, onClose, onSearchOpen }: MobileNavProps) {
  const pathname = usePathname();

  // Prevent body scroll when nav is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navigationItems = [
    { 
      name: 'Home', 
      href: '/', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      name: 'Clothing', 
      href: '/clothing', 
      icon: '👔',
      description: 'Suits, shirts & casual wear'
    },
    { 
      name: 'Footwear', 
      href: '/footwear', 
      icon: '👞',
      description: 'Dress shoes & casual sneakers'
    },
    { 
      name: 'Accessories', 
      href: '/accessories', 
      icon: '⌚',
      description: 'Watches, belts & wallets'
    },
    { 
      name: 'Grooming', 
      href: '/grooming', 
      icon: '🧴',
      description: 'Skincare & fragrance'
    }
  ];

  const quickActions = [
    {
      name: 'Search Products',
      action: () => {
        onClose();
        onSearchOpen();
      },
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    }
  ];

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[9999] lg:hidden">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        ></div>

        {/* Sidebar */}
        <div className="fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-gradient-to-b from-white via-purple-50 to-white backdrop-blur-md border-r border-purple-200 shadow-2xl transform transition-transform duration-300 ease-in-out">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-purple-200">
              <div className="pg-heading text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                GentsLabel
              </div>
              <button
                onClick={onClose}
                className="text-purple-600 bg-purple-100 hover:bg-purple-200 border border-purple-300 hover:border-purple-400 p-3 rounded-xl pg-transition"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-6">
              <nav className="px-6 space-y-2">
                {navigationItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center space-x-4 px-4 py-4 rounded-2xl pg-transition group ${
                        isActive
                          ? 'bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 border border-purple-300'
                          : 'text-purple-600 hover:text-purple-800 hover:bg-purple-50'
                      }`}
                    >
                      <div className="flex-shrink-0">
                        {typeof item.icon === 'string' ? (
                          <span className="text-2xl">{item.icon}</span>
                        ) : (
                          <div className="text-purple-500">{item.icon}</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold">{item.name}</div>
                        {item.description && (
                          <div className="text-sm text-purple-500 group-hover:text-purple-600 pg-transition">
                            {item.description}
                          </div>
                        )}
                      </div>
                      {isActive && (
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Quick Actions */}
              <div className="px-6 mt-8">
                <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={action.action}
                      className="w-full flex items-center space-x-4 px-4 py-3 rounded-2xl text-purple-600 hover:text-purple-800 hover:bg-purple-50 pg-transition group"
                    >
                      <div className="text-purple-500">{action.icon}</div>
                      <span className="font-medium">{action.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Featured Categories */}
              <div className="px-6 mt-8">
                <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-4">
                  Popular Categories
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: 'Suits', href: '/search?q=suits', gradient: 'from-purple-600 to-purple-800' },
                    { name: 'Watches', href: '/search?q=watches', gradient: 'from-indigo-600 to-purple-700' },
                    { name: 'Shoes', href: '/search?q=shoes', gradient: 'from-violet-600 to-purple-700' },
                    { name: 'Cologne', href: '/search?q=cologne', gradient: 'from-purple-700 to-indigo-800' }
                  ].map((category, index) => (
                    <Link
                      key={index}
                      href={category.href}
                      onClick={onClose}
                      className={`bg-gradient-to-br ${category.gradient} rounded-2xl p-4 text-center hover:shadow-lg hover:shadow-purple-500/25 pg-transition hover:scale-105 border border-purple-200`}
                    >
                      <div className="text-white font-medium text-sm">{category.name}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-purple-200">
              {/* Shop Location */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-3">
                  Visit Our Store
                </h3>
                <div className="space-y-2 text-sm text-purple-600">
                  <div className="flex items-start space-x-2">
                    <svg className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Ashongman Road, North Legon, Accra, Ghana<br />Agbogba, Accra</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:+233559128632" className="hover:text-purple-800 transition-colors">+233 55 912 8632</a>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-purple-600">
                  Elevating men's style with timeless elegance
                </p>
                <div className="mt-4 flex justify-center space-x-4">
                  <a href="https://wa.me/233559128632" target="_blank" rel="noopener noreferrer" className="text-purple-500 hover:text-green-500 pg-transition">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.787"/>
                    </svg>
                  </a>
                  <a href="tel:+233559128632" className="text-purple-500 hover:text-purple-700 pg-transition">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}