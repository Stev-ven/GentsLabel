import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-purple-50 border-t border-purple-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="pg-heading text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                GentsLabel
              </span>
            </div>
            <p className="text-purple-600">
              Elevating men's style with timeless elegance and contemporary sophistication.
            </p>
          </div>

          {/* Shop Location */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-purple-800 mb-4">Visit Our Store</h3>
            <div className="text-purple-600 space-y-2">
              <p className="flex items-start justify-center md:justify-start space-x-2">
                <svg className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Ashongman Road, North Legon, Accra, Ghana<br />Agbogba, Accra<br /></span>
              </p>
              <p className="flex items-center justify-center md:justify-start space-x-2">
                <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+233 55 912 8632</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-purple-800 mb-4">Quick Links</h3>
            <div className="space-y-2 text-purple-600">
              <Link href="/clothing" className="block hover:text-purple-800 transition-colors">Clothing</Link>
              <Link href="/footwear" className="block hover:text-purple-800 transition-colors">Footwear</Link>
              <Link href="/accessories" className="block hover:text-purple-800 transition-colors">Accessories</Link>
              <Link href="/grooming" className="block hover:text-purple-800 transition-colors">Grooming</Link>
              <a href="tel:+233559128632" className="block hover:text-purple-800 transition-colors">Call Us</a>
              <a href="https://wa.me/233559128632" target="_blank" rel="noopener noreferrer" className="block hover:text-purple-800 transition-colors">WhatsApp</a>
            </div>
          </div>

          {/* Developer Services */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-purple-800 mb-4">Need a Website?</h3>
            <div className="text-purple-600 space-y-2">
              <p className="text-sm mb-3">
                Professional websites & business software development
              </p>
              <div className="space-y-2">
                <p className="flex items-center justify-center md:justify-start space-x-2">
                  <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:projects.stevbyte@gmail.com" className="hover:text-purple-800 transition-colors text-sm">
                    projects.stevbyte@gmail.com
                  </a>
                </p>
                <p className="flex items-center justify-center md:justify-start space-x-2">
                  <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+233559128632" className="hover:text-purple-800 transition-colors text-sm">
                    +233 55 912 8632
                  </a>
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-700 border border-purple-300">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Custom Solutions
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-200 pt-8 text-center text-purple-600">
          <p>&copy; 2026 GentsLabel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}