"use client";

import Link from "next/link";

export default function AdminDashboard() {
  const categories = [
    { name: 'Clothing', href: '/admin/clothing', count: 6, icon: '👔' },
    { name: 'Footwear', href: '/admin/footwear', count: 6, icon: '👞' },
    { name: 'Accessories', href: '/admin/accessories', count: 6, icon: '⌚' },
    { name: 'Grooming', href: '/admin/grooming', count: 6, icon: '🧴' }
  ];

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
              <Link href="/admin" className="text-pg-deep-purple font-medium">Dashboard</Link>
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

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="pg-heading text-4xl font-bold text-gentleman-charcoal mb-4">
            Admin Dashboard
          </h1>
          <p className="text-xl text-refined-gray">
            Manage your GentsLabel store categories and subcategories
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-elegant-light-gray rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-refined-gray text-sm">Total Categories</p>
                <p className="text-2xl font-bold text-gentleman-charcoal">4</p>
              </div>
              <div className="w-12 h-12 bg-pg-light-purple rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="bg-elegant-light-gray rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-refined-gray text-sm">Total Subcategories</p>
                <p className="text-2xl font-bold text-gentleman-charcoal">24</p>
              </div>
              <div className="w-12 h-12 bg-pg-deep-purple rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="bg-elegant-light-gray rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-refined-gray text-sm">Active Products</p>
                <p className="text-2xl font-bold text-gentleman-charcoal">156</p>
              </div>
              <div className="w-12 h-12 bg-success-emerald rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="bg-elegant-light-gray rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-refined-gray text-sm">Recent Orders</p>
                <p className="text-2xl font-bold text-gentleman-charcoal">23</p>
              </div>
              <div className="w-12 h-12 bg-pg-royal-purple rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h8"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Category Management */}
        <div className="bg-white border border-elegant-light-gray rounded-2xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="pg-heading text-2xl font-bold text-gentleman-charcoal">
              Category Management
            </h2>
            <button className="bg-pg-deep-purple text-white px-6 py-3 rounded-lg font-medium pg-transition hover:bg-pg-royal-purple">
              Add New Category
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link key={index} href={category.href} className="group">
                <div className="border border-elegant-light-gray rounded-2xl p-6 pg-transition hover:shadow-lg hover:border-pg-light-purple">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl">{category.icon}</div>
                    <div className="flex space-x-2">
                      <button className="text-refined-gray hover:text-pg-deep-purple pg-transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button className="text-refined-gray hover:text-alert-crimson pg-transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  <h3 className="pg-heading text-lg font-semibold text-gentleman-charcoal mb-2">
                    {category.name}
                  </h3>
                  <p className="text-refined-gray text-sm mb-4">
                    {category.count} subcategories
                  </p>
                  
                  <div className="flex items-center text-pg-deep-purple font-medium group-hover:text-pg-royal-purple pg-transition">
                    <span className="text-sm">Manage Subcategories</span>
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-white border border-elegant-light-gray rounded-2xl p-8">
          <h2 className="pg-heading text-2xl font-bold text-gentleman-charcoal mb-6">
            Recent Activity
          </h2>
          
          <div className="space-y-4">
            {[
              { action: 'Added subcategory "Shirts" to Clothing', time: '2 hours ago', type: 'create' },
              { action: 'Updated "Watches" subcategory in Accessories', time: '4 hours ago', type: 'update' },
              { action: 'Removed "Vintage" subcategory from Clothing', time: '1 day ago', type: 'delete' },
              { action: 'Created new category "Seasonal"', time: '2 days ago', type: 'create' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-elegant-light-gray rounded-lg">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.type === 'create' ? 'bg-success-emerald' :
                  activity.type === 'update' ? 'bg-pg-deep-purple' : 'bg-alert-crimson'
                }`}>
                  {activity.type === 'create' && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                    </svg>
                  )}
                  {activity.type === 'update' && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                    </svg>
                  )}
                  {activity.type === 'delete' && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-gentleman-charcoal font-medium">{activity.action}</p>
                  <p className="text-refined-gray text-sm">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}