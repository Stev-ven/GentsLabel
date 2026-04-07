'use client';

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductImageGallery from "../../components/ProductImageGallery";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function GroomingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-purple-600">Loading...</div>
    </div>}>
      <GroomingContent />
    </Suspense>
  );
}

function GroomingContent() {
  const searchParams = useSearchParams();
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  useEffect(() => {
    const subcategory = searchParams.get('subcategory');
    setSelectedSubcategory(subcategory);
  }, [searchParams]);

  const subcategories = [
    { name: 'Skincare', count: 28, image: '🧴' },
    { name: 'Fragrances', count: 22, image: '🍃' },
    { name: 'Hair Care', count: 18, image: '💇‍♂️' },
    { name: 'Shaving', count: 24, image: '🪒' },
    { name: 'Beard Care', count: 16, image: '🧔' },
    { name: 'Body Care', count: 20, image: '🚿' }
  ];

  const allProducts = [
    {
      id: 'grooming-1',
      name: 'Premium Face Moisturizer',
      price: 89,
      category: 'Skincare',
      images: [
        '/images/products/grooming/product-1-1.jpg',
        '/images/products/grooming/product-1-2.jpg',
        '/images/products/grooming/product-1-3.jpg',
        '/images/products/grooming/product-1-4.jpg'
      ]
    },
    {
      id: 'grooming-2',
      name: 'Signature Cologne',
      price: 149,
      originalPrice: 199,
      category: 'Fragrances',
      images: [
        '/images/products/grooming/product-2-1.jpg',
        '/images/products/grooming/product-2-2.jpg',
        '/images/products/grooming/product-2-3.jpg',
        '/images/products/grooming/product-2-4.jpg'
      ]
    },
    {
      id: 'grooming-3',
      name: 'Styling Pomade',
      price: 39,
      category: 'Hair Care',
      images: [
        '/images/products/grooming/product-3-1.jpg',
        '/images/products/grooming/product-3-2.jpg',
        '/images/products/grooming/product-3-3.jpg',
        '/images/products/grooming/product-3-4.jpg'
      ]
    },
    {
      id: 'grooming-4',
      name: 'Safety Razor Set',
      price: 129,
      category: 'Shaving',
      images: [
        '/images/products/grooming/product-4-1.jpg',
        '/images/products/grooming/product-4-2.jpg',
        '/images/products/grooming/product-4-3.jpg',
        '/images/products/grooming/product-4-4.jpg'
      ]
    },
    {
      id: 'grooming-5',
      name: 'Beard Oil & Balm Kit',
      price: 69,
      category: 'Beard Care',
      images: [
        '/images/products/grooming/product-5-1.jpg',
        '/images/products/grooming/product-5-2.jpg',
        '/images/products/grooming/product-5-3.jpg',
        '/images/products/grooming/product-5-4.jpg'
      ]
    },
    {
      id: 'grooming-6',
      name: 'Luxury Body Wash',
      price: 49,
      category: 'Body Care',
      images: [
        '/images/products/grooming/product-6-1.jpg',
        '/images/products/grooming/product-6-2.jpg',
        '/images/products/grooming/product-6-3.jpg',
        '/images/products/grooming/product-6-4.jpg'
      ]
    },
    // Additional products for better filtering
    {
      id: 'grooming-7',
      name: 'Anti-Aging Serum',
      price: 119,
      category: 'Skincare',
      images: [
        '/images/products/grooming/product-1-1.jpg',
        '/images/products/grooming/product-1-2.jpg',
        '/images/products/grooming/product-1-3.jpg',
        '/images/products/grooming/product-1-4.jpg'
      ]
    },
    {
      id: 'grooming-8',
      name: 'Fresh Citrus Cologne',
      price: 89,
      category: 'Fragrances',
      images: [
        '/images/products/grooming/product-2-1.jpg',
        '/images/products/grooming/product-2-2.jpg',
        '/images/products/grooming/product-2-3.jpg',
        '/images/products/grooming/product-2-4.jpg'
      ]
    }
  ];

  // Filter products based on selected subcategory
  const filteredProducts = selectedSubcategory
    ? allProducts.filter(product => product.category === selectedSubcategory)
    : allProducts;

  const clearFilter = () => {
    setSelectedSubcategory(null);
    window.history.pushState({}, '', '/grooming');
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
                🧴 {selectedSubcategory ? selectedSubcategory : 'Grooming Collection'}
              </span>
            </h1>
            <p className="text-xl text-purple-600 max-w-3xl mx-auto">
              {selectedSubcategory
                ? `Elevate your daily routine with our premium ${selectedSubcategory.toLowerCase()} collection designed for the modern gentleman.`
                : "Elevate your daily routine with our premium grooming collection. From skincare essentials to signature fragrances, discover products that enhance your natural confidence and sophistication."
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
              Grooming Essentials
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subcategories.map((subcategory, index) => (
              <Link
                key={index}
                href={`/grooming?subcategory=${encodeURIComponent(subcategory.name)}`}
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

      {/* Featured Products */}
      <section className="py-16 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
            <h2 className="pg-heading text-2xl md:text-4xl font-bold">
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Featured Grooming
              </span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <select className="bg-white border border-purple-300 rounded-xl px-4 py-2 text-purple-700 focus:ring-2 focus:ring-purple-400 outline-none shadow-sm">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Best Sellers</option>
              </select>
              <button className="bg-white border border-purple-300 rounded-xl px-4 py-2 text-purple-700 hover:border-purple-400 pg-transition shadow-sm">
                Skin Type Guide
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product: any) => (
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
                      <button className="bg-white/90 hover:bg-white text-purple-600 hover:text-purple-700 p-2 rounded-full pg-transition shadow-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-2">
                      <span className="text-sm text-purple-600 font-medium">{product.category}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-700 pg-transition">
                      {product.name}
                    </h3>
                    <div className="mb-3">
                      <div className="flex items-center space-x-1 mb-2">
                        {[1, 2, 3, 4, 5].map(star => (
                          <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                        ))}
                        <span className="text-xs text-gray-500 ml-1">(4.9)</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded border border-purple-200">
                          All Skin Types
                        </span>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded border border-green-200">
                          Natural
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-purple-600">₵{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">₵{product.originalPrice}</span>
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

          <div className="text-center mt-12">
            <button className="border-2 border-purple-500 text-purple-600 hover:text-white px-8 py-3 rounded-xl font-semibold pg-transition hover:bg-purple-500 hover:border-purple-500">
              View All Grooming
            </button>
          </div>
        </div>
      </section>

      {/* Grooming Guide Section */}
      <section className="py-16 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="pg-heading text-2xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                The GentsLabel Grooming Guide
              </span>
            </h2>
            <p className="text-xl text-purple-600">
              Expert tips and routines for the modern gentleman
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Morning Routine', desc: 'Start your day with confidence', icon: '🌅', gradient: 'from-purple-600 to-purple-800' },
              { title: 'Skincare Basics', desc: 'Essential steps for healthy skin', icon: '✨', gradient: 'from-indigo-600 to-purple-700' },
              { title: 'Fragrance Guide', desc: 'Find your signature scent', icon: '🌿', gradient: 'from-violet-600 to-purple-700' },
              { title: 'Beard Maintenance', desc: 'Keep your beard looking sharp', icon: '🧔', gradient: 'from-purple-700 to-indigo-800' }
            ].map((guide, index) => (
              <div key={index} className={`bg-gradient-to-br ${guide.gradient} rounded-3xl p-6 text-center hover:shadow-2xl hover:shadow-purple-500/25 pg-transition hover:scale-105 group cursor-pointer border border-purple-200`}>
                <div className="text-4xl mb-4 transform group-hover:scale-110 pg-transition">{guide.icon}</div>
                <h3 className="pg-heading text-lg font-semibold text-white mb-2">
                  {guide.title}
                </h3>
                <p className="text-purple-100 text-sm mb-4 opacity-90">{guide.desc}</p>
                <button className="text-white font-medium group-hover:text-purple-200 pg-transition">
                  Read Guide →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Box */}
      <section className="py-16 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-12 text-center text-white border border-purple-500/20 shadow-2xl">
            <h2 className="pg-heading text-2xl md:text-4xl font-bold mb-4">
              GentsLabel Grooming Box
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Discover new premium grooming products delivered monthly.
              Curated by experts, tailored to your preferences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold">₵39</div>
                <div className="text-sm opacity-80">per month</div>
              </div>
              <div className="hidden sm:block text-white/50">•</div>
              <div className="text-center">
                <div className="text-2xl font-bold">4-6</div>
                <div className="text-sm opacity-80">premium products</div>
              </div>
              <div className="hidden sm:block text-white/50">•</div>
              <div className="text-center">
                <div className="text-2xl font-bold">Free</div>
                <div className="text-sm opacity-80">shipping</div>
              </div>
            </div>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-xl font-semibold pg-transition backdrop-blur-sm border border-white/20 transform hover:scale-105">
              Start Subscription
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
