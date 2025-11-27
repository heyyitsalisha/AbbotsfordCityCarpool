/**
 * ============================================
 * LANDING PAGE
 * ============================================
 * 
 * Homepage with:
 * - Hero section
 * - Feature highlights
 * - How it works
 * - SDG alignment
 * - Call to action
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FiUsers, 
  FiShield, 
  FiMapPin, 
  FiMessageCircle,
  FiArrowRight,
  FiCheck,
  FiDollarSign
} from 'react-icons/fi';
import { FaCar, FaLeaf, FaUniversity, FaHandHoldingHeart } from 'react-icons/fa';

export default function Landing() {
  const { currentUser, isDemoMode } = useAuth();

  // Features data
  const features = [
    {
      icon: FiUsers,
      title: 'Build Community',
      description: 'Connect with neighbors, make new friends, and strengthen Abbotsford\'s community through shared rides.'
    },
    {
      icon: FaLeaf,
      title: 'Go Green',
      description: 'Reduce carbon emissions and traffic congestion. Every shared ride helps protect our environment.'
    },
    {
      icon: FaUniversity,
      title: 'UFV Integration',
      description: 'Special verification for UFV students. Get to campus reliably and affordably.'
    },
    {
      icon: FiShield,
      title: 'Safe & Verified',
      description: 'All users verified with ID. See ratings, reviews, and photos before accepting any ride.'
    },
    {
      icon: FaHandHoldingHeart,
      title: 'Thank You Gifts',
      description: 'Show appreciation to drivers with small gifts. Keep the spirit friendly, not transactional.'
    },
    {
      icon: FiMapPin,
      title: 'Smart Matching',
      description: 'Our algorithm finds the best matches based on your route, schedule, and preferences.'
    }
  ];

  // How it works steps
  const steps = [
    {
      number: '01',
      title: 'Create Your Profile',
      description: 'Sign up with your email. UFV students get automatic verification with their @student.ufv.ca email.'
    },
    {
      number: '02',
      title: 'Post or Find a Ride',
      description: 'Offer your spare seats or request a ride. Set your route, time, and preferences.'
    },
    {
      number: '03',
      title: 'Get Matched',
      description: 'Our smart algorithm finds compatible carpools based on routes and schedules.'
    },
    {
      number: '04',
      title: 'Connect & Ride',
      description: 'Chat with your match, coordinate details, and enjoy a friendly ride together!'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm font-medium">City Studio Abbotsford × UFV Initiative</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Share Rides.<br />
              <span className="text-primary-200">Build Community.</span><br />
              Go Green.
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Connect with Abbotsford residents, students, and workers to share rides, 
              reduce emissions, and make meaningful friendships.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {currentUser || isDemoMode ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                >
                  Go to Dashboard
                  <FiArrowRight />
                </Link>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                  >
                    Get Started Free
                    <FiArrowRight />
                  </Link>
                  <Link
                    to="/demo-select"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all"
                  >
                    Try Demo Mode
                  </Link>
                </>
              )}
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <FiCheck className="text-green-400" />
                <span>Free to Use</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCheck className="text-green-400" />
                <span>ID Verified Users</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCheck className="text-green-400" />
                <span>UFV Student Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#FAFAFA"/>
          </svg>
        </div>
      </section>

      {/* ==================== FEATURES SECTION ==================== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Why Choose City Carpool?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              More than just a ride-sharing app. We're building a connected, 
              sustainable community in Abbotsford.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="text-2xl text-primary-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get started in minutes. It's simple, safe, and free.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-primary-100 -translate-x-1/2" />
                )}
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-2xl font-bold text-white">{step.number}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SDG SECTION ==================== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary-600 font-semibold mb-2">Sustainability Impact</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Aligned with UN Sustainable Development Goals
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every ride shared contributes to a more sustainable future.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* SDG 10 */}
            <div className="bg-white p-6 rounded-2xl shadow-card text-center">
              <div className="w-16 h-16 bg-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">10</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Reduced Inequalities</h3>
              <p className="text-sm text-gray-600">
                Transportation equity for all, regardless of car ownership.
              </p>
            </div>

            {/* SDG 11 */}
            <div className="bg-white p-6 rounded-2xl shadow-card text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">11</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Sustainable Cities</h3>
              <p className="text-sm text-gray-600">
                Building inclusive, safe, and sustainable urban mobility.
              </p>
            </div>

            {/* SDG 12 */}
            <div className="bg-white p-6 rounded-2xl shadow-card text-center">
              <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">12</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Responsible Consumption</h3>
              <p className="text-sm text-gray-600">
                Maximizing vehicle utility, reducing waste and emissions.
              </p>
            </div>

            {/* SDG 13 */}
            <div className="bg-white p-6 rounded-2xl shadow-card text-center">
              <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">13</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Climate Action</h3>
              <p className="text-sm text-gray-600">
                Direct reduction in carbon emissions through shared transport.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <section className="py-20 bg-primary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Start Carpooling?
          </h2>
          <p className="text-lg text-white/90 mb-10">
            Join the Abbotsford community making our city greener and more connected.
          </p>
          
          {!(currentUser || isDemoMode) && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                Create Free Account
              </Link>
              <Link
                to="/demo-select"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white border-2 border-white/30 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all"
              >
                Explore Demo
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
