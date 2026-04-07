'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);

  const heroSlides = [
    {
      id: 1,
      title: "Elevate Your",
      subtitle: "Style",
      description: "Effortless fits for everyday living—discover casual pieces designed for comfort, versatility, and modern style.",
      image: "/images/hero/hero.casual.jpg",
      primaryButton: "Shop Casual",
      secondaryButton: "View Lookbook",
      gradient: "from-purple-600 to-purple-800"
    },
    {
      id: 2,
      title: "Step Into",
      subtitle: "Style",
      description: "From everyday essentials to standout pairs, our premium sneakers deliver comfort, versatility, and effortless style for every step you take.",
      image: "/images/hero/hero.sneakers.jpg",
      primaryButton: "Shop Sneakers",
      secondaryButton: "View Collection",
      gradient: "from-indigo-600 to-purple-700"
    },
    {
      id: 3,
      title: "Perfect Your",
      subtitle: "Details",
      description: "Sharp, tailored shirts crafted for confidence—perfect for every formal moment.",
      image: "/images/hero/hero.1.jpg",
      primaryButton: "Shop Accessories",
      secondaryButton: "Grooming Guide",
      gradient: "from-violet-600 to-purple-700"
    },
    {
      id: 4,
      title: "Define Your",
      subtitle: "Presence",
      description: "Signature scents crafted to leave a lasting impression—refined fragrances for the modern gentleman.",
      image: "/images/hero/perfumes.jpg",
      primaryButton: "Shop Fragrances",
      secondaryButton: "Discover Scents",
      gradient: "from-purple-700 to-indigo-800"
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const getButtonHref = (buttonText: string, isSecondary: boolean = false) => {
    if (isSecondary) {
      switch (buttonText) {
        case 'View Lookbook': return '/clothing';
        case 'View Collection': return '/footwear';
        case 'Grooming Guide': return '/grooming';
        case 'Discover Scents': return '/grooming?subcategory=Fragrances';
        default: return '/search';
      }
    } else {
      switch (buttonText) {
        case 'Shop Casual': return '/clothing?subcategory=Casual Shirts';
        case 'Shop Sneakers': return '/footwear?subcategory=Sneakers';
        case 'Shop Accessories': return '/accessories';
        case 'Shop Fragrances': return '/grooming?subcategory=Fragrances';
        default: return '/clothing';
      }
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Hero Section - Modern Card Carousel */}
      <section className="relative py-20 bg-gradient-to-br from-purple-50 via-white to-purple-100 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-200 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h1 className="pg-heading text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 bg-clip-text text-transparent">
                Discover Your Style
              </span>
            </h1>
            <p className="text-xl text-purple-600 max-w-2xl mx-auto">
              Curated collections for the modern gentleman who values quality and sophistication
            </p>
          </div>

          {/* Cards Container */}
          <div className="relative">
            {/* Main Card Display */}
            <div className="flex justify-center mb-8">
              <div className="relative w-full max-w-4xl">
                {heroSlides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                      index === currentSlide
                        ? 'opacity-100 scale-100 z-20'
                        : index === (currentSlide - 1 + heroSlides.length) % heroSlides.length
                        ? 'opacity-30 scale-90 -translate-x-full z-10'
                        : index === (currentSlide + 1) % heroSlides.length
                        ? 'opacity-30 scale-90 translate-x-full z-10'
                        : 'opacity-0 scale-75 z-0'
                    }`}
                  >
                    <div className="bg-white rounded-3xl shadow-2xl border border-purple-200 overflow-hidden">
                      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
                        {/* Image Side - Show first on mobile */}
                        <div className="relative bg-gradient-to-br from-purple-100 to-purple-200 order-1 lg:order-2 min-h-[300px] lg:min-h-[500px]">
                          <img
                            src={slide.image}
                            alt={`${slide.title} ${slide.subtitle}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 via-transparent to-transparent"></div>
                          
                          {/* Floating Elements */}
                          <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-purple-200">
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                              <span className="text-sm font-medium text-gray-700">New Collection</span>
                            </div>
                          </div>
                        </div>

                        {/* Content Side - Show second on mobile */}
                        <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center order-2 lg:order-1">
                          <div className="space-y-4 lg:space-y-6">
                            {/* Category Badge */}
                            <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium border border-purple-200">
                              <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                              Featured Collection
                            </div>

                            {/* Title */}
                            <div>
                              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                                {slide.title}
                              </h2>
                              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                                {slide.subtitle}
                              </h3>
                            </div>

                            {/* Description */}
                            <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
                              {slide.description}
                            </p>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-2 lg:pt-4">
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  window.location.href = getButtonHref(slide.primaryButton);
                                }}
                                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-2xl font-semibold text-base lg:text-lg pg-transition hover:shadow-xl hover:shadow-purple-500/25 transform hover:scale-105"
                              >
                                {slide.primaryButton}
                              </button>
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setIsNavigating(true);
                                  setTimeout(() => {
                                    window.location.href = getButtonHref(slide.secondaryButton, true);
                                  }, 100);
                                }}
                                className="border-2 border-purple-300 text-purple-700 hover:border-purple-500 hover:bg-purple-50 px-6 lg:px-8 py-3 lg:py-4 rounded-2xl font-semibold text-base lg:text-lg pg-transition"
                              >
                                {isNavigating ? 'Loading...' : slide.secondaryButton}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center space-x-6">
              {/* Previous Button */}
              <button
                onClick={() => prevSlide()}
                className="bg-white hover:bg-purple-50 text-purple-600 p-4 rounded-2xl shadow-lg border border-purple-200 hover:border-purple-300 pg-transition hover:scale-110"
                aria-label="Previous slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Slide Indicators */}
              <div className="flex space-x-3">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`transition-all duration-300 ${
                      index === currentSlide
                        ? 'w-12 h-4 bg-purple-600 rounded-full'
                        : 'w-4 h-4 bg-purple-300 rounded-full hover:bg-purple-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={() => nextSlide()}
                className="bg-white hover:bg-purple-50 text-purple-600 p-4 rounded-2xl shadow-lg border border-purple-200 hover:border-purple-300 pg-transition hover:scale-110"
                aria-label="Next slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Slide Counter */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-purple-700 px-4 py-2 rounded-2xl text-sm font-medium border border-purple-200 shadow-lg">
              {currentSlide + 1} of {heroSlides.length}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
            {[
              { number: '500+', label: 'Premium Products' },
              { number: '50K+', label: 'Happy Customers' },
              { number: '99%', label: 'Satisfaction Rate' },
              { number: '24/7', label: 'Customer Support' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-purple-200 shadow-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">{stat.number}</div>
                <div className="text-sm text-purple-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="pg-heading text-5xl font-bold mb-6 text-crisp">
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent text-crisp">
                Shop by Category
              </span>
            </h2>
            <p className="text-xl text-purple-600 max-w-2xl mx-auto text-crisp">
              Explore our carefully curated collections designed for the modern gentleman
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Clothing', desc: 'Suits, shirts & casual wear', icon: '👔', href: '/clothing', gradient: 'from-purple-600 to-purple-800' },
              { name: 'Footwear', desc: 'Dress shoes & Sneakers', icon: '👞', href: '/footwear', gradient: 'from-indigo-600 to-purple-700' },
              { name: 'Accessories', desc: 'Watches, belts & wallets', icon: '⌚', href: '/accessories', gradient: 'from-violet-600 to-purple-700' },
              { name: 'Grooming', desc: 'Skincare & fragrance', icon: '🧴', href: '/grooming', gradient: 'from-purple-700 to-indigo-800' }
            ].map((category, index) => (
              <Link key={index} href={category.href} className="group cursor-pointer">
                <div className={`bg-gradient-to-br ${category.gradient} rounded-3xl p-8 text-center pg-transition group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-purple-500/25 border border-purple-200`}>
                  <div className="text-5xl mb-6 transform group-hover:scale-110 pg-transition">{category.icon}</div>
                  <h3 className="pg-heading text-xl font-semibold mb-3 text-white text-crisp">{category.name}</h3>
                  <p className="text-sm text-purple-100 opacity-90 text-crisp">{category.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}