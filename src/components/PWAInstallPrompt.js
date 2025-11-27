/**
 * ============================================
 * PWA INSTALL PROMPT COMPONENT
 * ============================================
 * 
 * Shows a banner prompting users to install
 * the app on their home screen
 */

import React from 'react';
import { FiX, FiSmartphone, FiDownload } from 'react-icons/fi';
import { FaCar } from 'react-icons/fa';

export default function PWAInstallPrompt({ onInstall, onDismiss }) {
  // Detect iOS
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-slideUp safe-area-bottom">
      <div className="bg-white border-t border-gray-200 shadow-strong">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-start gap-4">
            {/* App Icon */}
            <div className="w-14 h-14 bg-primary-500 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0">
              <FaCar className="text-white text-2xl" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-800 mb-1">
                Add to Home Screen
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Install City Carpool for quick access and a better experience!
              </p>

              {isIOS ? (
                // iOS Instructions
                <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600">
                  <p className="flex items-center gap-2">
                    <span>Tap</span>
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-gray-200 rounded">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      </svg>
                    </span>
                    <span>then "Add to Home Screen"</span>
                  </p>
                </div>
              ) : (
                // Android/Desktop Install Button
                <div className="flex items-center gap-2">
                  <button
                    onClick={onInstall}
                    className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
                  >
                    <FiDownload />
                    Install App
                  </button>
                  <button
                    onClick={onDismiss}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                  >
                    Not Now
                  </button>
                </div>
              )}
            </div>

            {/* Close Button */}
            <button
              onClick={onDismiss}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Dismiss"
            >
              <FiX className="text-xl" />
            </button>
          </div>
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
