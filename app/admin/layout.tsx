"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Don't check authentication for login page
    if (pathname === '/admin/login') {
      setIsLoading(false);
      return;
    }

    // Check if user is authenticated
    const checkAuth = () => {
      const adminAuth = localStorage.getItem('adminAuthenticated');
      const loginTime = localStorage.getItem('adminLoginTime');
      
      if (adminAuth === 'true' && loginTime) {
        // Check if session is still valid (24 hours)
        const sessionDuration = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
        const currentTime = Date.now();
        const timeSinceLogin = currentTime - parseInt(loginTime);
        
        if (timeSinceLogin < sessionDuration) {
          setIsAuthenticated(true);
        } else {
          // Session expired
          localStorage.removeItem('adminAuthenticated');
          localStorage.removeItem('adminLoginTime');
          router.push('/admin/login');
        }
      } else {
        // Not authenticated
        router.push('/admin/login');
      }
      
      setIsLoading(false);
    };

    checkAuth();
  }, [pathname, router]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-pg-light-purple border-t-pg-deep-purple rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-refined-gray">Verifying access...</p>
        </div>
      </div>
    );
  }

  // If on login page, render without authentication check
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // If not authenticated and not on login page, don't render anything
  // (user will be redirected to login)
  if (!isAuthenticated) {
    return null;
  }

  // Render admin content for authenticated users
  return <>{children}</>;
}