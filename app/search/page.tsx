'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import ProductImageGallery from '../../components/ProductImageGallery';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { allProducts } from '../../lib/products';

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      <div className="text-white">Loading...</div>
    </div>}>
      <SearchContent />
    </Suspense>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('relevance');

  const categories = ['All', 'Clothing', 'Footwear', 'Accessories', 'Grooming'];

  useEffect(() => {
    filterProducts();
  }, [searchQuery, selectedCategory, sortBy]);

  const filterProducts = () => {
    let filtered = allProducts;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.subcategory.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default: // relevance
        // Keep original order for relevance
        break;
    }

    setFilteredProducts(filtered);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Search Section */}
      <section className="py-12 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Header */}
          <div className="text-center mb-12">
            <h1 className="pg-heading text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Search Products
              </span>
            </h1>
            <p className="text-xl text-purple-600">
              Find the perfect pieces for your sophisticated wardrobe
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, categories, or styles..."
                className="w-full bg-white border border-purple-300 rounded-2xl px-6 py-4 pl-14 text-gray-900 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none shadow-sm text-lg"
              />
              <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl font-medium pg-transition ${
                    selectedCategory === category
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-purple-600 hover:bg-purple-50 border border-purple-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort Filter */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-purple-300 rounded-xl px-4 py-2 text-purple-700 focus:ring-2 focus:ring-purple-500 outline-none shadow-sm"
            >
              <option value="relevance">Sort by: Relevance</option>
              <option value="name">Sort by: Name</option>
              <option value="price-low">Sort by: Price (Low to High)</option>
              <option value="price-high">Sort by: Price (High to Low)</option>
            </select>
          </div>

          {/* Results Count */}
          <div className="mb-8">
            <p className="text-purple-600">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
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
                    </div>

                    <div className="p-6">
                      <div className="mb-2">
                        <span className="text-sm text-purple-600 font-medium">{product.subcategory}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-purple-700 pg-transition">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-xl font-bold text-purple-600">₵{product.price}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">₵{product.originalPrice}</span>
                          )}
                        </div>
                        <Link href={`/product/${product.id}`} className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-3 py-2 rounded-lg text-sm font-medium pg-transition hover:shadow-lg transform hover:scale-105">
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
              <h3 className="pg-heading text-2xl font-bold text-gray-900 mb-4">No products found</h3>
              <p className="text-purple-600 mb-8">
                Try adjusting your search terms or browse our categories
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {categories.slice(1).map((category) => (
                  <Link
                    key={category}
                    href={`/${category.toLowerCase()}`}
                    className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-3 rounded-xl font-medium pg-transition hover:shadow-lg transform hover:scale-105"
                  >
                    Browse {category}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
