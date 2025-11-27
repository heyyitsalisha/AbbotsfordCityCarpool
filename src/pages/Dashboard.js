/**
 * ============================================
 * DASHBOARD PAGE
 * ============================================
 * 
 * Main user dashboard with:
 * - Welcome section
 * - Quick stats
 * - Quick actions
 * - Recent activity
 * - Active rides
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FiPlus, 
  FiSearch, 
  FiUsers, 
  FiMessageSquare,
  FiMapPin,
  FiClock,
  FiArrowRight,
  FiCheck,
  FiStar,
  FiDollarSign
} from 'react-icons/fi';
import { FaCar, FaLeaf, FaGraduationCap } from 'react-icons/fa';

export default function Dashboard() {
  const { 
    currentUser, 
    userProfile, 
    isDemoMode, 
    getUserRides, 
    getUserMatches,
    getUserConversations,
    notifications 
  } = useAuth();

  // Get user data
  const userRides = getUserRides();
  const userMatches = getUserMatches();
  const conversations = getUserConversations();
  
  // Calculate stats
  const activeRides = userRides.filter(r => r.status === 'active').length;
  const pendingMatches = userMatches.filter(m => m.status === 'pending').length;
  const unreadMessages = conversations.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

  // Quick actions
  const quickActions = [
    {
      title: 'Offer a Ride',
      description: 'Share your journey',
      icon: FaCar,
      path: '/offer-ride',
      gradient: 'from-primary-500 to-primary-600',
      iconBg: 'bg-primary-400'
    },
    {
      title: 'Request a Ride',
      description: 'Find a carpool',
      icon: FiSearch,
      path: '/request-ride',
      gradient: 'from-blue-500 to-blue-600',
      iconBg: 'bg-blue-400'
    },
    {
      title: 'View Matches',
      description: `${pendingMatches} pending`,
      icon: FiUsers,
      path: '/matches',
      gradient: 'from-purple-500 to-purple-600',
      iconBg: 'bg-purple-400'
    },
    {
      title: 'Messages',
      description: `${unreadMessages} unread`,
      icon: FiMessageSquare,
      path: '/messages',
      gradient: 'from-orange-500 to-orange-600',
      iconBg: 'bg-orange-400'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==================== WELCOME SECTION ==================== */}
        <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={userProfile?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser?.email}`}
                alt="Profile"
                className="w-16 h-16 rounded-2xl object-cover border-2 border-primary-100"
              />
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                  Welcome back, {userProfile?.firstName || 'there'}! 👋
                </h1>
                <p className="text-gray-600 mt-1">
                  {isDemoMode ? 'You\'re exploring in demo mode' : 'Ready to share or find a ride?'}
                </p>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {userProfile?.isVerified && (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                  <FiCheck className="text-xs" />
                  Verified
                </span>
              )}
              {userProfile?.isUFVStudent && (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                  <FaGraduationCap className="text-xs" />
                  UFV Student
                </span>
              )}
              {isDemoMode && (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium">
                  🎭 Demo Mode
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ==================== STATS CARDS ==================== */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <FaCar className="text-primary-500" />
              </div>
              <span className="text-xs font-medium text-gray-500">Active</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{activeRides}</p>
            <p className="text-sm text-gray-600 mt-1">Rides Posted</p>
          </div>

          <div className="bg-white rounded-xl shadow-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FiUsers className="text-purple-500" />
              </div>
              <span className="text-xs font-medium text-gray-500">Pending</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{pendingMatches}</p>
            <p className="text-sm text-gray-600 mt-1">Matches</p>
          </div>

          <div className="bg-white rounded-xl shadow-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <FiStar className="text-yellow-500" />
              </div>
              <span className="text-xs font-medium text-gray-500">Rating</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{userProfile?.rating?.toFixed(1) || '5.0'}</p>
            <p className="text-sm text-gray-600 mt-1">Star Rating</p>
          </div>

          <div className="bg-white rounded-xl shadow-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <FiDollarSign className="text-green-500" />
              </div>
              <span className="text-xs font-medium text-gray-500">Earned</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">${userProfile?.credits || 0}</p>
            <p className="text-sm text-gray-600 mt-1">Credits</p>
          </div>
        </div>

        {/* ==================== QUICK ACTIONS ==================== */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.path}
                className={`relative bg-gradient-to-br ${action.gradient} rounded-2xl p-6 text-white overflow-hidden group hover:shadow-lg transition-shadow`}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
                
                <div className={`w-12 h-12 ${action.iconBg} rounded-xl flex items-center justify-center mb-4`}>
                  <action.icon className="text-xl text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{action.title}</h3>
                <p className="text-white/80 text-sm">{action.description}</p>
                
                <div className="absolute bottom-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FiArrowRight />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* ==================== ACTIVE RIDES ==================== */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Your Active Rides</h2>
              <Link 
                to="/offer-ride" 
                className="text-sm text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1"
              >
                <FiPlus className="text-sm" />
                New Ride
              </Link>
            </div>

            {userRides.filter(r => r.status === 'active').length > 0 ? (
              <div className="space-y-4">
                {userRides.filter(r => r.status === 'active').slice(0, 3).map((ride) => (
                  <div 
                    key={ride.id}
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      ride.type === 'offer' ? 'bg-primary-100 text-primary-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {ride.type === 'offer' ? <FaCar /> : <FiSearch />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                          ride.type === 'offer' 
                            ? 'bg-primary-100 text-primary-700' 
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {ride.type === 'offer' ? 'Offering' : 'Requesting'}
                        </span>
                      </div>
                      <p className="font-medium text-gray-800 truncate">
                        {ride.fromLocation} → {ride.toLocation}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <FiClock className="text-xs" />
                          {ride.date} at {ride.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FaCar className="text-2xl text-gray-400" />
                </div>
                <p className="text-gray-600 mb-4">No active rides yet</p>
                <Link
                  to="/offer-ride"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
                >
                  <FiPlus />
                  Post a Ride
                </Link>
              </div>
            )}
          </div>

          {/* ==================== RECENT NOTIFICATIONS ==================== */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
            </div>

            {notifications && notifications.length > 0 ? (
              <div className="space-y-4">
                {notifications.slice(0, 4).map((notif) => (
                  <div 
                    key={notif.id}
                    className={`flex items-start gap-4 p-4 rounded-xl transition-colors ${
                      notif.read ? 'bg-gray-50' : 'bg-primary-50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      notif.type === 'match' ? 'bg-purple-100 text-purple-600' : 
                      notif.type === 'message' ? 'bg-blue-100 text-blue-600' :
                      'bg-primary-100 text-primary-600'
                    }`}>
                      {notif.type === 'match' ? <FiUsers /> : 
                       notif.type === 'message' ? <FiMessageSquare /> : <FaCar />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800">{notif.title}</p>
                      <p className="text-sm text-gray-600 mt-0.5">{notif.message}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(notif.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FiMessageSquare className="text-2xl text-gray-400" />
                </div>
                <p className="text-gray-600">No recent activity</p>
                <p className="text-sm text-gray-500 mt-1">
                  Post a ride to start getting matches!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ==================== IMPACT STATS ==================== */}
        <div className="mt-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 sm:p-8 text-white">
          <div className="flex items-center gap-3 mb-6">
            <FaLeaf className="text-2xl text-primary-200" />
            <h2 className="text-xl font-bold">Your Environmental Impact</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            <div>
              <p className="text-4xl font-bold">{(userProfile?.ridesCompleted || 0) * 5}</p>
              <p className="text-primary-200 mt-1">kg CO₂ saved</p>
            </div>
            <div>
              <p className="text-4xl font-bold">{userProfile?.ridesCompleted || 0}</p>
              <p className="text-primary-200 mt-1">Rides shared</p>
            </div>
            <div>
              <p className="text-4xl font-bold">{(userProfile?.ridesCompleted || 0) * 15}</p>
              <p className="text-primary-200 mt-1">km of emissions avoided</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
