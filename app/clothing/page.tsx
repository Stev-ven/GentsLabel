'use client';

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductImageGallery from "../../components/ProductImageGallery";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { allProducts } from "../../lib/products";

export default function ClothingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      <div className="text-white">Loading...</div>
    </div>}>
      <ClothingContent />
    </Suspense>
  );
}

function ClothingContent() {
  const searchParams = useSearchParams();
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  useEffect(() => {
    const subcategory = searchParams.get('subcategory');
    setSelectedSubcategory(subcategory);
  }, [searchParams]);

  const subcategories = [
    { name: 'Clothing', count: 2, image: '👔' },
    { name: 'Footwear', count: 4, image: '👞' },
    { name: 'Accessories', count: 2, image: '⌚' },
    { name: 'Grooming', count: 2, image: '🧴' }
  ];

  // Get all products from all categories
  const allProductsData = allProducts;

  // Filter products based on selected subcategory (now by category instead of subcategory)
  const filteredProducts = selectedSubcategory
    ? allProductsData.filter(product => product.category === selectedSubcategory)
    : allProductsData;

  const clearFilter = () => {
    setSelectedSubcategory(null);
    window.history.pushState({}, '', '/clothing');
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
                🛍️ {selectedSubcategory ? selectedSubcategory : 'All Products'}
              </span>
            </h1>
            <p className="text-xl text-purple-600 max-w-3xl mx-auto">
              {selectedSubcategory
                ? `Discover our premium ${selectedSubcategory.toLowerCase()} collection crafted for the modern gentleman.`
                : "Discover our complete collection of premium men's fashion. From clothing and footwear to accessories and grooming essentials, each piece embodies sophistication and contemporary style."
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
              Shop by Category
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subcategories.map((subcategory, index) => (
              <Link
                key={index}
                href={`/clothing?subcategory=${encodeURIComponent(subcategory.name)}`}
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
      <section className="py-16 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
            <h2 className="pg-heading text-2xl md:text-4xl font-bold">
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Featured Products
              </span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <select className="bg-white border border-purple-300 rounded-xl px-4 py-2 text-purple-700 focus:ring-2 focus:ring-purple-400 outline-none shadow-sm">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Best Sellers</option>
              </select>
              <button className="bg-white border border-purple-300 rounded-xl px-4 py-2 text-purple-700 hover:border-purple-400 hover:bg-purple-50 pg-transition shadow-sm">
                Size Guide
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product: any) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="bg-white rounded-3xl overflow-hidden border border-purple-200 shadow-lg pg-transition group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-purple-500/25">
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
                      <button className="bg-white/90 hover:bg-white text-purple-600 hover:text-purple-700 p-2 rounded-full pg-transition shadow-md border border-purple-200">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-2">
                      <span className="text-sm text-purple-600 font-medium">{product.subcategory}</span>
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
                        <span className="text-xs text-gray-500 ml-1">(4.8)</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded border border-purple-200">
                          S-XXL
                        </span>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded border border-green-200">
                          Premium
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

                    {/* WhatsApp Order Button */}
                    <div className="mt-3">
                      <a
                        href={`https://wa.me/233559128632?text=${encodeURIComponent(`Hi! I'm interested in this product:\n\n*${product.name}*\nPrice: ₵${product.price}\n\nPlease let me know about availability of this. Thank you!`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-4 py-2 rounded-xl font-medium pg-transition hover:shadow-lg transform hover:scale-105 flex items-center justify-center space-x-2"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.787"/>
                        </svg>
                        <span>Order via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && selectedSubcategory && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👔</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-6">No products available in the {selectedSubcategory} category.</p>
              <button
                onClick={clearFilter}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-xl font-medium pg-transition"
              >
                View All Products
              </button>
            </div>
          )}

          <div className="text-center mt-12">
            <button className="border-2 border-purple-500 text-purple-600 hover:text-white px-8 py-3 rounded-xl font-semibold pg-transition hover:bg-purple-500 hover:border-purple-600">
              View All Products
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
