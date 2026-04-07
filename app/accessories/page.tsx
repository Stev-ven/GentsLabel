'use client';

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductImageGallery from "../../components/ProductImageGallery";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function AccessoriesContent() {
  const searchParams = useSearchParams();
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  useEffect(() => {
    const subcategory = searchParams.get('subcategory');
    setSelectedSubcategory(subcategory);
  }, [searchParams]);

  const subcategories = [
    { name: 'Watches', count: 32, image: '⌚' },
    { name: 'Belts', count: 18, image: '🔗' },
    { name: 'Wallets', count: 24, image: '💳' },
    { name: 'Ties & Bow Ties', count: 28, image: '👔' },
    { name: 'Cufflinks', count: 16, image: '💎' },
    { name: 'Bags', count: 14, image: '💼' }
  ];

  const allProducts = [
    { 
      id: 'accessories-1', 
      name: 'Swiss Automatic Watch', 
      price: 899, 
      category: 'Watches', 
      images: [
        '/images/products/accessories/product-1-1.jpg',
        '/images/products/accessories/product-1-2.jpg',
        '/images/products/accessories/product-1-3.jpg',
        '/images/products/accessories/product-1-4.jpg'
      ]
    },
    { 
      id: 'accessories-2', 
      name: 'Italian Leather Belt', 
      price: 129, 
      originalPrice: 179, 
      category: 'Belts', 
      images: [
        '/images/products/accessories/product-2-1.jpg',
        '/images/products/accessories/product-2-2.jpg',
        '/images/products/accessories/product-2-3.jpg',
        '/images/products/accessories/product-2-4.jpg'
      ]
    },
    { 
      id: 'accessories-3', 
      name: 'Premium Leather Wallet', 
      price: 189, 
      category: 'Wallets', 
      images: [
        '/images/products/accessories/product-3-1.jpg',
        '/images/products/accessories/product-3-2.jpg',
        '/images/products/accessories/product-3-3.jpg',
        '/images/products/accessories/product-3-4.jpg'
      ]
    },
    { 
      id: 'accessories-4', 
      name: 'Silk Paisley Tie', 
      price: 79, 
      category: 'Ties & Bow Ties', 
      images: [
        '/images/products/accessories/product-4-1.jpg',
        '/images/products/accessories/product-4-2.jpg',
        '/images/products/accessories/product-4-3.jpg',
        '/images/products/accessories/product-4-4.jpg'
      ]
    },
    { 
      id: 'accessories-5', 
      name: 'Sterling Silver Cufflinks', 
      price: 149, 
      category: 'Cufflinks', 
      images: [
        '/images/products/accessories/product-5-1.jpg',
        '/images/products/accessories/product-5-2.jpg',
        '/images/products/accessories/product-5-3.jpg',
        '/images/products/accessories/product-5-4.jpg'
      ]
    },
    { 
      id: 'accessories-6', 
      name: 'Executive Briefcase', 
      price: 449, 
      category: 'Bags', 
      images: [
        '/images/products/accessories/product-6-1.jpg',
        '/images/products/accessories/product-6-2.jpg',
        '/images/products/accessories/product-6-3.jpg',
        '/images/products/accessories/product-6-4.jpg'
      ]
    },
    // Additional products for better filtering
    { 
      id: 'accessories-7', 
      name: 'Classic Chronograph Watch', 
      price: 599, 
      category: 'Watches', 
      images: [
        '/images/products/accessories/product-1-1.jpg',
        '/images/products/accessories/product-1-2.jpg',
        '/images/products/accessories/product-1-3.jpg',
        '/images/products/accessories/product-1-4.jpg'
      ]
    },
    { 
      id: 'accessories-8', 
      name: 'Reversible Leather Belt', 
      price: 89, 
      category: 'Belts', 
      images: [
        '/images/products/accessories/product-2-1.jpg',
        '/images/products/accessories/product-2-2.jpg',
        '/images/products/accessories/product-2-3.jpg',
        '/images/products/accessories/product-2-4.jpg'
      ]
    }
  ];

  // Filter products based on selected subcategory
  const filteredProducts = selectedSubcategory 
    ? allProducts.filter(product => product.category === selectedSubcategory)
    : allProducts;

  const clearFilter = () => {
    setSelectedSubcategory(null);
    window.history.pushState({}, '', '/accessories');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-100/50 to-purple-200/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h1 className="pg-heading text-4xl md:text-6xl font-bold">
              <span className="bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 bg-clip-text text-transparent">
                ⌚ {selectedSubcategory ? selectedSubcategory : 'Accessories Collection'}
              </span>
            </h1>
            <p className="text-xl text-purple-600 max-w-3xl mx-auto">
              {selectedSubcategory 
                ? `Discover our premium ${selectedSubcategory.toLowerCase()} collection designed for the discerning gentleman.`
                : "Complete your sophisticated look with our curated selection of premium accessories. From timepieces to leather goods, each piece adds the perfect finishing touch to your ensemble."
              }
            </p>
            {selectedSubcategory && (
              <button 
                onClick={clearFilter}
                className="inline-flex items-center space-x-2 bg-purple-100 hover:bg-purple-200 text-purple-700 hover:text-purple-800 px-4 py-2 rounded-xl font-medium pg-transition border border-purple-300 hover:border-purple-400"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Clear Filter</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Subcategories */}
      {!selectedSubcategory && (
        <section className="py-16 bg-gradient-to-b from-white to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="pg-heading text-2xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Essential Accessories
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {subcategories.map((subcategory, index) => (
                <Link 
                  key={index} 
                  href={`/accessories?subcategory=${encodeURIComponent(subcategory.name)}`}
                  className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-8 text-center backdrop-blur-sm border border-purple-200 shadow-2xl pg-transition hover:scale-105 hover:shadow-purple-500/25 group cursor-pointer"
                >
                  <div className="text-5xl mb-6 transform group-hover:scale-110 pg-transition">{subcategory.image}</div>
                  <h3 className="pg-heading text-xl font-semibold text-white mb-3 group-hover:text-purple-100 pg-transition">
                    {subcategory.name}
                  </h3>
                  <p className="text-purple-100 mb-4">{subcategory.count} items</p>
                  <span className="text-purple-200 font-medium group-hover:text-white pg-transition">
                    Shop Now →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products Section */}
      <section className="py-16 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
            <h2 className="pg-heading text-2xl md:text-4xl font-bold">
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                {selectedSubcategory ? selectedSubcategory : 'Featured Accessories'}
              </span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <select className="bg-white border border-purple-200 rounded-xl px-4 py-2 text-purple-600 focus:ring-2 focus:ring-purple-400 outline-none">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Most Popular</option>
              </select>
              <button className="bg-white border border-purple-200 rounded-xl px-4 py-2 text-purple-600 hover:border-purple-400 pg-transition">
                Gift Guide
              </button>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group cursor-pointer">
                  <div className="bg-white rounded-3xl overflow-hidden border border-purple-200 shadow-lg pg-transition group-hover:scale-105 group-hover:shadow-purple-500/25">
                    <div className="relative">
                      <ProductImageGallery 
                        images={product.images}
                        productName={product.name}
                      />
                      {product.originalPrice && (
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-xl text-sm font-medium shadow-lg z-10">
                          Sale
                        </div>
                      )}
                      <div className="absolute top-4 right-4 z-10">
                        <button className="bg-white/80 hover:bg-white text-purple-600 hover:text-purple-700 p-2 rounded-full pg-transition border border-purple-200">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="mb-2">
                        <span className="text-sm text-purple-600 font-medium">{product.category}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-purple-800 mb-3 group-hover:text-purple-600 pg-transition">
                        {product.name}
                      </h3>
                      <div className="mb-3">
                        <div className="flex items-center space-x-1 mb-2">
                          {[1, 2, 3, 4, 5].map(star => (
                            <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                          ))}
                          <span className="text-xs text-purple-500 ml-1">(4.8)</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold text-purple-600">₵{product.price}</span>
                          {product.originalPrice && (
                            <span className="text-lg text-purple-400 line-through">₵{product.originalPrice}</span>
                          )}
                        </div>
                        <Link href={`/product/${product.id}`} className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-2 rounded-xl font-medium pg-transition hover:shadow-lg transform hover:scale-105">
                          View Details →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-6">🔍</div>
              <h3 className="text-2xl font-semibold text-purple-800 mb-4">No products found</h3>
              <p className="text-purple-600 mb-6">We couldn't find any products in this category.</p>
              <button 
                onClick={clearFilter}
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-3 rounded-xl font-medium pg-transition"
              >
                View All Products
              </button>
            </div>
          )}

          {!selectedSubcategory && (
            <div className="text-center mt-12">
              <button className="border-2 border-purple-500 text-purple-600 hover:text-white px-8 py-3 rounded-xl font-semibold pg-transition hover:bg-purple-500 hover:border-purple-500">
                View All Accessories
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Gift Guide Section */}
      <section className="py-16 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="pg-heading text-2xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Perfect Gifts for Every Occasion
              </span>
            </h2>
            <p className="text-xl text-purple-600">
              Thoughtfully curated gift sets for the discerning gentleman
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Executive Collection', price: 299, items: 'Watch + Wallet + Belt', gradient: 'from-purple-600 to-purple-800' },
              { title: 'Formal Essentials', price: 199, items: 'Tie + Cufflinks + Pocket Square', gradient: 'from-indigo-600 to-purple-700' },
              { title: 'Travel Companion', price: 399, items: 'Briefcase + Wallet + Watch', gradient: 'from-violet-600 to-purple-700' }
            ].map((gift, index) => (
              <div key={index} className={`bg-gradient-to-br ${gift.gradient} rounded-3xl p-8 text-center hover:shadow-2xl hover:shadow-purple-500/25 pg-transition hover:scale-105 border border-purple-200`}>
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="pg-heading text-xl font-semibold text-white mb-3">
                  {gift.title}
                </h3>
                <p className="text-purple-100 mb-4 opacity-90">{gift.items}</p>
                <div className="text-2xl font-bold text-white mb-6">₵{gift.price}</div>
                <button className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-xl font-medium pg-transition backdrop-blur-sm border border-white/20">
                  Shop Gift Set
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function AccessoriesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-purple-600">Loading...</div>
    </div>}>
      <AccessoriesContent />
    </Suspense>
  );
}
