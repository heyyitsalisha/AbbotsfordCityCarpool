/**
 * ============================================
 * FOOTER COMPONENT
 * ============================================
 * 
 * Professional footer with:
 * - Copyright notice
 * - Quick links
 * - Social links
 * - City Studio branding
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { FaCar } from 'react-icons/fa';
import { FiMail, FiMapPin, FiHeart } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                <FaCar className="text-white text-lg" />
              </div>
              <div>
                <span className="text-sm text-gray-500 font-medium block leading-none">Abbotsford</span>
                <span className="text-lg font-bold text-primary-500 leading-tight">City Carpool</span>
              </div>
            </div>
            <p className="text-gray-600 mb-4 max-w-md">
              Connecting Abbotsford's community through shared rides. Building friendships, 
              reducing emissions, and making transportation accessible for everyone.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FiMapPin className="text-primary-500" />
              <span>Abbotsford, British Columbia, Canada</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-600 hover:text-primary-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/about#how-it-works" className="text-gray-600 hover:text-primary-500 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/about#sustainability" className="text-gray-600 hover:text-primary-500 transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link to="/about#safety" className="text-gray-600 hover:text-primary-500 transition-colors">
                  Safety & Trust
                </Link>
              </li>
              <li>
                <Link to="/about#legal" className="text-gray-600 hover:text-primary-500 transition-colors">
                  Legal Framework
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="mailto:contact@abbycitycarpool.com" 
                  className="flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors"
                >
                  <FiMail className="text-sm" />
                  contact@abbycitycarpool.com
                </a>
              </li>
            </ul>
            
            {/* Partnership Badges */}
            <div className="mt-6">
              <p className="text-xs text-gray-500 mb-2">In Partnership With</p>
              <div className="flex items-center gap-4">
                <div className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg">
                  City Studio Abbotsford
                </div>
                <div className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg">
                  UFV
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            
            {/* Copyright */}
            <div className="text-sm text-gray-500 text-center md:text-left">
              © {currentYear} Alisha Merchant. All rights reserved.
            </div>

            {/* Made with love */}
            <div className="flex items-center gap-1 text-sm text-gray-500">
              Made with <FiHeart className="text-red-500 mx-1" /> in Abbotsford, BC
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6 text-sm">
              <Link to="/about#privacy" className="text-gray-500 hover:text-primary-500 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/about#terms" className="text-gray-500 hover:text-primary-500 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Safe area padding for mobile */}
      <div className="safe-area-bottom" />
    </footer>
  );
}
