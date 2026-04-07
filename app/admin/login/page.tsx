"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  // The admin access code (in a real app, this would be stored securely)
  const ADMIN_CODE = '054764';

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digits
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    
    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
    
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    // Handle backspace
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const enteredCode = code.join('');
    
    if (enteredCode.length !== 6) {
      setError('Please enter all 6 digits');
      setLoading(false);
      return;
    }
    
    // Simulate API call delay
    setTimeout(() => {
      if (enteredCode === ADMIN_CODE) {
        // Store admin session (in a real app, use proper authentication)
        localStorage.setItem('adminAuthenticated', 'true');
        localStorage.setItem('adminLoginTime', Date.now().toString());
        router.push('/admin');
      } else {
        setError('Invalid access code. Please try again.');
        setCode(['', '', '', '', '', '']);
        // Focus first input
        document.getElementById('code-0')?.focus();
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-pg-gradient-hero flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="pg-heading text-3xl font-bold text-gentleman-charcoal">
            GentsLabel
          </Link>
          <p className="text-refined-gray mt-2">Admin Access</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-pg-light-purple rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
            <h1 className="pg-heading text-2xl font-bold text-gentleman-charcoal mb-2">
              Admin Authentication
            </h1>
            <p className="text-refined-gray">
              Enter your 6-digit access code to continue
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* 6-Digit Code Input */}
            <div className="flex justify-center space-x-3 mb-6">
              {code.map((digit, index) => (
                <input
                  key={index}
                  id={`code-${index}`}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-12 text-center text-xl font-bold border-2 border-elegant-light-gray rounded-lg focus:border-pg-deep-purple focus:ring-2 focus:ring-pg-light-purple outline-none pg-transition"
                  disabled={loading}
                />
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-alert-crimson/10 border border-alert-crimson/20 rounded-lg p-3 mb-6">
                <p className="text-alert-crimson text-sm text-center">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || code.some(digit => !digit)}
              className="w-full bg-pg-deep-purple text-white py-3 rounded-lg font-medium pg-transition hover:bg-pg-royal-purple disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Verifying...</span>
                </div>
              ) : (
                'Access Admin Panel'
              )}
            </button>
          </form>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-refined-gray text-sm">
              Need help? Contact your system administrator
            </p>
          </div>
        </div>

        {/* Back to Site */}
        <div className="text-center mt-6">
          <Link 
            href="/" 
            className="text-refined-gray hover:text-pg-deep-purple pg-transition text-sm"
          >
            ← Back to GentsLabel
          </Link>
        </div>
      </div>
    </div>
  );
}