/**
 * ============================================
 * BROWSE RIDES PAGE
 * ============================================
 * 
 * Shows all available rides from other users
 * with ability to request to join
 */

import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FiMapPin, FiCalendar, FiClock, FiUsers, FiCheck, FiFilter } from 'react-icons/fi';
import { FaCar, FaGraduationCap } from 'react-icons/fa';
import { toast } from 'react-toastify';

export default function BrowseRides() {
  const { 
    demoRides, 
    demoUserId, 
    currentUser,
    getDemoProfile,
    isDemoMode,
    demoMatches,
    setDemoMatches
  } = useAuth();

  const [filter, setFilter] = useState('all'); // all, offers, requests

  // Get current user ID
  const userId = isDemoMode ? demoUserId : currentUser?.uid;

  // Filter rides from other users
  const availableRides = demoRides
    .filter(ride => ride.userId !== userId && ride.status === 'active')
    .filter(ride => {
      if (filter === 'all') return true;
      if (filter === 'offers') return ride.type === 'offer';
      if (filter === 'requests') return ride.type === 'request';
      return true;
    });

  // Request to join a ride
  const handleRequestJoin = (ride) => {
    // Check if already matched
    const existingMatch = demoMatches?.find(m => 
      m.matchedRideId === ride.id && (m.userId === userId || m.matchedUserId === userId)
    );

    if (existingMatch) {
      toast.info('You already have a match for this ride!');
      return;
    }

    // Create new match
    const newMatch = {
      id: `match-${Date.now()}`,
      userId: userId,
      matchedUserId: ride.userId,
      rideId: null,
      matchedRideId: ride.id,
      compatibility: 90,
      matchType: 'exact',
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // Add to matches
    const updatedMatches = [...(demoMatches || []), newMatch];
    setDemoMatches(updatedMatches);
    localStorage.setItem('demoMatches', JSON.stringify(updatedMatches));
    
    toast.success('Request sent! Check your matches.');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Browse Rides</h1>
          <p className="text-gray-600">Find rides from other community members</p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-xl shadow-card p-2 mb-6 flex gap-2">
          {[
            { key: 'all', label: 'All Rides' },
            { key: 'offers', label: 'Ride Offers' },
            { key: 'requests', label: 'Ride Requests' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-colors ${
                filter === tab.key
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Rides List */}
        {availableRides.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-card p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FaCar className="text-3xl text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">No rides available</h2>
            <p className="text-gray-600">Check back later or post your own ride!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {availableRides.map((ride) => {
              const driver = getDemoProfile(ride.userId);
              
              return (
                <div 
                  key={ride.id}
                  className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      {/* User Avatar */}
                      <img
                        src={driver?.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                        alt={driver?.firstName}
                        className="w-14 h-14 rounded-xl object-cover"
                      />

                      {/* Ride Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-lg font-semibold text-gray-800">
                                {driver?.firstName} {driver?.lastName}
                              </h3>
                              {driver?.isVerified && (
                                <FiCheck className="text-green-500 text-sm" />
                              )}
                              {driver?.isUFVStudent && (
                                <FaGraduationCap className="text-blue-500 text-sm" />
                              )}
                            </div>
                            <p className="text-sm text-gray-500">
                              ⭐ {driver?.rating?.toFixed(1)} • {driver?.ridesCompleted} rides
                            </p>
                          </div>

                          {/* Ride Type Badge */}
                          <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                            ride.type === 'offer'
                              ? 'bg-primary-100 text-primary-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {ride.type === 'offer' ? '🚗 Offering' : '👋 Requesting'}
                          </span>
                        </div>

                        {/* Route */}
                        <div className="flex items-center gap-2 text-gray-700 mb-2">
                          <FiMapPin className="text-primary-500" />
                          <span className="font-medium">
                            {ride.fromLocation} → {ride.toLocation}
                          </span>
                        </div>

                        {/* Time & Details */}
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                          <span className="flex items-center gap-1">
                            <FiCalendar />
                            {ride.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <FiClock />
                            {ride.time}
                          </span>
                          {ride.availableSeats && (
                            <span className="flex items-center gap-1">
                              <FiUsers />
                              {ride.availableSeats} seats
                            </span>
                          )}
                          {ride.flexibleTime && (
                            <span className="text-primary-600">± Flexible</span>
                          )}
                        </div>

                        {/* Notes */}
                        {ride.notes && (
                          <p className="text-sm text-gray-500 italic mb-4">"{ride.notes}"</p>
                        )}

                        {/* Action Button */}
                        <button
                          onClick={() => handleRequestJoin(ride)}
                          className="w-full sm:w-auto px-6 py-2.5 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
                        >
                          {ride.type === 'offer' ? 'Request to Join' : 'Offer to Drive'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
