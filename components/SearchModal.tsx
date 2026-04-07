'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProductImageGallery from './ProductImageGallery';
import { allProducts } from '../lib/products';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Quick search data (subset of products for modal display)
const quickSearchProducts = allProducts.slice(0, 6); // Show first 6 products as featured

const popularSearches = [
  "suits", "dress shoes", "watches", "cologne", "blazers", "sneakers", "wallets", "ties"
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(quickSearchProducts);
  const router = useRouter();

  useEffect(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const filtered = allProducts.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.subcategory.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(quickSearchProducts);
    }
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    onClose();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      handleSearch(searchQuery);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative min-h-screen flex items-start justify-center p-4 pt-16">
        <div className="relative w-full max-w-4xl bg-white/95 backdrop-blur-md rounded-3xl border border-purple-200 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-purple-200">
            <h2 className="pg-heading text-2xl font-bold text-gray-900">Search Products</h2>
            <button
              onClick={onClose}
              className="text-purple-600 hover:text-purple-800 p-2 rounded-full hover:bg-purple-100 pg-transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Search Input */}
          <div className="p-6 border-b border-purple-200">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search for products, categories, or styles..."
                className="w-full bg-white border border-purple-300 rounded-2xl px-6 py-4 pl-14 text-gray-900 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none shadow-sm text-lg"
                autoFocus
              />
              <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 max-h-96 overflow-y-auto">
            {searchQuery.trim() ? (
              // Search Results
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Search Results</h3>
                  <button
                    onClick={() => handleSearch(searchQuery)}
                    className="text-purple-600 hover:text-purple-800 text-sm font-medium pg-transition"
                  >
                    View all results →
                  </button>
                </div>
                
                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredProducts.slice(0, 4).map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSearch(product.name)}
                        className="flex items-center space-x-4 p-4 rounded-2xl bg-purple-50 hover:bg-purple-100 pg-transition cursor-pointer border border-purple-200 hover:border-purple-300"
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 truncate">{product.name}</h4>
                          <p className="text-sm text-purple-600">{product.subcategory}</p>
                          <p className="text-sm font-semibold text-purple-700">₵{product.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-purple-600">No products found for "{searchQuery}"</p>
                    <button
                      onClick={() => handleSearch(searchQuery)}
                      className="mt-4 text-purple-600 hover:text-purple-800 font-medium pg-transition"
                    >
                      Search all products →
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Popular Searches
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Searches</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {popularSearches.map((search) => (
                    <button
                      key={search}
                      onClick={() => handleSearch(search)}
                      className="px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 hover:text-purple-800 rounded-xl text-sm font-medium pg-transition border border-purple-200 hover:border-purple-300"
                    >
                      {search}
                    </button>
                  ))}
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Products</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickSearchProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleSearch(product.name)}
                      className="flex items-center space-x-4 p-4 rounded-2xl bg-purple-50 hover:bg-purple-100 pg-transition cursor-pointer border border-purple-200 hover:border-purple-300"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate">{product.name}</h4>
                        <p className="text-sm text-purple-600">{product.subcategory}</p>
                        <p className="text-sm font-semibold text-purple-700">₵{product.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-purple-200">
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleSearch(searchQuery || '')}
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-3 rounded-xl font-medium pg-transition hover:shadow-lg transform hover:scale-105"
              >
                {searchQuery.trim() ? `Search for "${searchQuery}"` : 'Browse All Products'}
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 border border-purple-300 text-purple-600 hover:text-purple-700 rounded-xl font-medium pg-transition hover:bg-purple-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}