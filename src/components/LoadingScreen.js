/**
 * ============================================
 * LOADING SCREEN COMPONENT
 * ============================================
 * 
 * Full screen loading state with branding
 */

import React from 'react';
import { FaCar } from 'react-icons/fa';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50">
      {/* Logo */}
      <div className="mb-8 animate-pulse">
        <div className="w-20 h-20 bg-primary-500 rounded-3xl flex items-center justify-center shadow-lg">
          <FaCar className="text-white text-4xl" />
        </div>
      </div>

      {/* Brand Name */}
      <div className="text-center mb-8">
        <p className="text-gray-500 font-medium mb-1">Abbotsford</p>
        <h1 className="text-2xl font-bold text-primary-500">City Carpool</h1>
      </div>

      {/* Loading Indicator */}
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>

      {/* Tagline */}
      <p className="text-gray-400 text-sm mt-8">
        Connecting communities, one ride at a time
      </p>
    </div>
  );
}
