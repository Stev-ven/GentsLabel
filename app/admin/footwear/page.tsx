"use client";

import Link from "next/link";
import { useState } from "react";

interface Subcategory {
  id: string;
  name: string;
  description: string;
  count: number;
  active: boolean;
  imageUrl?: string;
}

export default function FootwearSubcategoriesAdmin() {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([
    { id: '1', name: 'Dress Shoes', description: 'Formal leather dress shoes', count: 16, active: true, imageUrl: '/images/products/footwear/product-1.jpg' },
    { id: '2', name: 'Sneakers', description: 'Everyday Sneakers', count: 24, active: true, imageUrl: '/images/products/footwear/product-2.jpg' },
    { id: '3', name: 'Boots', description: 'Ankle and knee-high boots', count: 18, active: true, imageUrl: '/images/products/footwear/product-3.jpg' },
    { id: '4', name: 'Loafers', description: 'Slip-on loafers and moccasins', count: 12, active: true, imageUrl: '/images/products/footwear/product-4.jpg' },
    { id: '5', name: 'Athletic', description: 'Sports and running shoes', count: 20, active: true, imageUrl: '/images/products/footwear/product-5.jpg' },
    { id: '6', name: 'Sandals', description: 'Summer sandals and slides', count: 8, active: true, imageUrl: '/images/products/footwear/product-6.jpg' }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingSubcategory, setEditingSubcategory] = useState<Subcategory | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: '',
    active: true
  });

  const handleEdit = (subcategory: Subcategory) => {
    setEditingSubcategory(subcategory);
    setFormData({
      name: subcategory.name,
      description: subcategory.description,
      imageUrl: subcategory.imageUrl || '',
      active: subcategory.active
    });
    setShowModal(true);
  };

  const handleAdd = () => {
    setEditingSubcategory(null);
    setFormData({
      name: '',
      description: '',
      imageUrl: '',
      active: true
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingSubcategory) {
      // Update existing subcategory
      setSubcategories(prev => prev.map(sub => 
        sub.id === editingSubcategory.id 
          ? { ...sub, ...formData }
          : sub
      ));
    } else {
      // Add new subcategory
      const newSubcategory: Subcategory = {
        id: Date.now().toString(),
        name: formData.name,
        description: formData.description,
        imageUrl: formData.imageUrl,
        count: 0,
        active: formData.active
      };
      setSubcategories(prev => [...prev, newSubcategory]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this subcategory?')) {
      setSubcategories(prev => prev.filter(sub => sub.id !== id));
    }
  };

  const toggleActive = (id: string) => {
    setSubcategories(prev => prev.map(sub => 
      sub.id === id ? { ...sub, active: !sub.active } : sub
    ));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-elegant-light-gray shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="pg-heading text-2xl font-bold text-gentleman-charcoal">
                GentsLabel
              </Link>
              <span className="ml-4 px-3 py-1 bg-pg-light-purple text-white text-sm rounded-full">
                Admin
              </span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <Link href="/admin" className="text-refined-gray hover:text-pg-deep-purple pg-transition">Dashboard</Link>
              <Link href="/admin/products" className="text-refined-gray hover:text-pg-deep-purple pg-transition">Products</Link>
              <Link href="/admin/orders" className="text-refined-gray hover:text-pg-deep-purple pg-transition">Orders</Link>
              <Link href="/" className="text-refined-gray hover:text-pg-deep-purple pg-transition">View Site</Link>
            </nav>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => {
                  localStorage.removeItem('adminAuthenticated');
                  localStorage.removeItem('adminLoginTime');
                  window.location.href = '/admin/login';
                }}
                className="text-refined-gray hover:text-pg-deep-purple pg-transition"
                title="Logout"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-elegant-light-gray py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex text-sm">
            <Link href="/admin" className="text-refined-gray hover:text-pg-deep-purple pg-transition">Admin</Link>
            <span className="mx-2 text-refined-gray">/</span>
            <span className="text-pg-deep-purple font-medium">Footwear Subcategories</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="pg-heading text-4xl font-bold text-gentleman-charcoal mb-2">
              👞 Footwear Subcategories
            </h1>
            <p className="text-xl text-refined-gray">
              Manage subcategories for the Footwear section
            </p>
          </div>
          <button 
            onClick={handleAdd}
            className="bg-pg-deep-purple text-white px-6 py-3 rounded-lg font-medium pg-transition hover:bg-pg-royal-purple"
          >
            Add Subcategory
          </button>
        </div>

        {/* Subcategories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subcategories.map((subcategory) => (
            <div key={subcategory.id} className="bg-white border border-elegant-light-gray rounded-2xl overflow-hidden hover:shadow-lg pg-transition">
              {/* Image */}
              {subcategory.imageUrl && (
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img 
                    src={subcategory.imageUrl} 
                    alt={subcategory.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/images/placeholder.svg';
                    }}
                  />
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="pg-heading text-lg font-semibold text-gentleman-charcoal">
                        {subcategory.name}
                      </h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        subcategory.active 
                          ? 'bg-success-emerald text-white' 
                          : 'bg-refined-gray text-white'
                      }`}>
                        {subcategory.active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <p className="text-refined-gray text-sm mb-3">
                      {subcategory.description}
                    </p>
                    <p className="text-pg-deep-purple font-medium text-sm">
                      {subcategory.count} products
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-elegant-light-gray">
                  <button
                    onClick={() => toggleActive(subcategory.id)}
                    className={`px-3 py-1 text-sm rounded-lg pg-transition ${
                      subcategory.active
                        ? 'text-refined-gray hover:text-alert-crimson'
                        : 'text-success-emerald hover:text-success-emerald'
                    }`}
                  >
                    {subcategory.active ? 'Deactivate' : 'Activate'}
                  </button>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(subcategory)}
                      className="text-refined-gray hover:text-pg-deep-purple pg-transition"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(subcategory.id)}
                      className="text-refined-gray hover:text-alert-crimson pg-transition"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
            <h2 className="pg-heading text-2xl font-bold text-gentleman-charcoal mb-6">
              {editingSubcategory ? 'Edit Subcategory' : 'Add New Subcategory'}
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gentleman-charcoal mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-elegant-light-gray rounded-lg focus:ring-2 focus:ring-pg-light-purple outline-none"
                  placeholder="Enter subcategory name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gentleman-charcoal mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-3 border border-elegant-light-gray rounded-lg focus:ring-2 focus:ring-pg-light-purple outline-none"
                  rows={3}
                  placeholder="Enter subcategory description"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gentleman-charcoal mb-2">
                  Image Path
                </label>
                <input
                  type="text"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                  className="w-full px-4 py-3 border border-elegant-light-gray rounded-lg focus:ring-2 focus:ring-pg-light-purple outline-none"
                  placeholder="/images/products/footwear/product-1.jpg"
                />
                <p className="text-xs text-refined-gray mt-1">
                  Use local image paths from /public/images/ directory
                </p>
                {formData.imageUrl && (
                  <div className="mt-2">
                    <img 
                      src={formData.imageUrl} 
                      alt="Preview" 
                      className="w-full h-32 object-cover rounded-lg"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/images/placeholder.svg';
                      }}
                    />
                  </div>
                )}
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="active"
                  checked={formData.active}
                  onChange={(e) => setFormData(prev => ({ ...prev, active: e.target.checked }))}
                  className="w-4 h-4 text-pg-deep-purple border-elegant-light-gray rounded focus:ring-pg-light-purple"
                />
                <label htmlFor="active" className="ml-2 text-sm text-gentleman-charcoal">
                  Active subcategory
                </label>
              </div>
            </div>
            
            <div className="flex space-x-4 mt-8">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-3 border border-elegant-light-gray text-refined-gray rounded-lg pg-transition hover:bg-elegant-light-gray"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-3 bg-pg-deep-purple text-white rounded-lg pg-transition hover:bg-pg-royal-purple"
              >
                {editingSubcategory ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}