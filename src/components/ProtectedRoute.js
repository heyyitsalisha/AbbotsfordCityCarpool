/**
 * ============================================
 * PROTECTED ROUTE COMPONENT
 * ============================================
 * 
 * Wrapper component that:
 * - Checks if user is authenticated
 * - Redirects to login if not
 * - Shows loading state while checking
 */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children }) {
  const { currentUser, isDemoMode, loading } = useAuth();
  const location = useLocation();

  // Show nothing while loading (prevents flash)
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!currentUser && !isDemoMode) {
    // Save the attempted URL for redirecting after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Render the protected content
  return children;
}
