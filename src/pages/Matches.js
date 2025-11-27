/**
 * ============================================
 * MATCHES PAGE
 * ============================================
 * 
 * Shows ride matches with:
 * - Match cards with compatibility score
 * - Accept/decline actions
 * - Filter by status
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Modal from '../components/Modal';
import { 
  FiMapPin, 
  FiCalendar, 
  FiClock, 
  FiCheck,
  FiX,
  FiMessageSquare,
  FiStar,
  FiFilter
} from 'react-icons/fi';
import { FaCar, FaGraduationCap } from 'react-icons/fa';
import { toast } from 'react-toastify';

export default function Matches() {
  const { 
    getUserMatches, 
    acceptMatch, 
    declineMatch, 
    getDemoProfile,
    demoRides,
    demoUserId
  } = useAuth();

  const [filter, setFilter] = useState('all');
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Get matches
  const matches = getUserMatches();

  // Filter matches
  const filteredMatches = matches.filter(match => {
    if (filter === 'all') return true;
    return match.status === filter;
  });

  // Get ride details
  const getRideDetails = (rideId) => {
    return demoRides.find(r => r.id === rideId);
  };

  // Get user profile
  const getUserProfile = (userId) => {
    return getDemoProfile(userId);
  };

  // Handle accept
  const handleAccept = async (matchId) => {
    try {
      await acceptMatch(matchId);
      toast.success('Match accepted! You can now chat with your carpool buddy.');
    } catch (error) {
      toast.error('Failed to accept match');
    }
  };

  // Handle decline
  const handleDecline = async (matchId) => {
    try {
      await declineMatch(matchId);
      toast.info('Match declined');
    } catch (error) {
      toast.error('Failed to decline match');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Matches</h1>
          <p className="text-gray-600">Connect with people heading your way</p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-xl shadow-card p-2 mb-6 flex gap-2">
          {['all', 'pending', 'accepted'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-colors ${
                filter === status
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status === 'pending' && matches.filter(m => m.status === 'pending').length > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                  {matches.filter(m => m.status === 'pending').length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Matches List */}
        {filteredMatches.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-card p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FiFilter className="text-3xl text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {filter === 'all' ? 'No matches yet' : `No ${filter} matches`}
            </h2>
            <p className="text-gray-600 mb-6">
              {filter === 'all' 
                ? 'Post a ride to start getting matches!' 
                : `You don't have any ${filter} matches right now.`}
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                to="/offer-ride"
                className="px-6 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
              >
                Offer a Ride
              </Link>
              <Link
                to="/request-ride"
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                Request a Ride
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMatches.map((match) => {
              const otherUserId = match.userId === demoUserId ? match.matchedUserId : match.userId;
              const otherUser = getUserProfile(otherUserId);
              const matchedRide = getRideDetails(match.matchedRideId);

              if (!otherUser) return null;

              return (
                <div 
                  key={match.id}
                  className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      {/* User Avatar */}
                      <img
                        src={otherUser.photoURL}
                        alt={otherUser.firstName}
                        className="w-16 h-16 rounded-xl object-cover cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() => {
                          setSelectedMatch({ ...match, otherUser });
                          setShowProfileModal(true);
                        }}
                      />

                      {/* Match Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg font-semibold text-gray-800">
                                {otherUser.firstName} {otherUser.lastName}
                              </h3>
                              {otherUser.isVerified && (
                                <span className="text-green-500" title="Verified">
                                  <FiCheck className="text-sm" />
                                </span>
                              )}
                              {otherUser.isUFVStudent && (
                                <span className="text-blue-500" title="UFV Student">
                                  <FaGraduationCap className="text-sm" />
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <FiStar className="text-yellow-500" />
                                {otherUser.rating.toFixed(1)}
                              </span>
                              <span>{otherUser.ridesCompleted} rides</span>
                            </div>
                          </div>

                          {/* Compatibility Badge */}
                          <div className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${
                            match.compatibility >= 90 
                              ? 'bg-green-100 text-green-700' 
                              : match.compatibility >= 70
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}>
                            {match.compatibility}% Match
                          </div>
                        </div>

                        {/* Ride Details */}
                        {matchedRide && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                                matchedRide.type === 'offer'
                                  ? 'bg-primary-100 text-primary-700'
                                  : 'bg-blue-100 text-blue-700'
                              }`}>
                                {matchedRide.type === 'offer' ? 'Offering Ride' : 'Requesting Ride'}
                              </span>
                              <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                                match.matchType === 'exact'
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}>
                                {match.matchType === 'exact' ? 'Exact Route' : 'Partial Route'}
                              </span>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-3 text-sm">
                              <div className="flex items-center gap-2 text-gray-700">
                                <FiMapPin className="text-primary-500 flex-shrink-0" />
                                <span className="truncate">
                                  {matchedRide.fromLocation} → {matchedRide.toLocation}
                                </span>
                              </div>
                              <div className="flex items-center gap-4 text-gray-600">
                                <span className="flex items-center gap-1">
                                  <FiCalendar className="text-gray-400" />
                                  {matchedRide.date}
                                </span>
                                <span className="flex items-center gap-1">
                                  <FiClock className="text-gray-400" />
                                  {matchedRide.time}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="mt-4 flex gap-3">
                          {match.status === 'pending' ? (
                            <>
                              <button
                                onClick={() => handleAccept(match.id)}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
                              >
                                <FiCheck />
                                Accept
                              </button>
                              <button
                                onClick={() => handleDecline(match.id)}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                              >
                                <FiX />
                                Decline
                              </button>
                            </>
                          ) : match.status === 'accepted' ? (
                            <Link
                              to="/messages"
                              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors"
                            >
                              <FiMessageSquare />
                              Send Message
                            </Link>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status Banner */}
                  {match.status === 'accepted' && (
                    <div className="px-6 py-3 bg-green-50 border-t border-green-100 flex items-center gap-2 text-green-700 text-sm">
                      <FiCheck />
                      <span>Match accepted! Start chatting to coordinate your ride.</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Profile Modal */}
        <Modal
          isOpen={showProfileModal}
          onClose={() => setShowProfileModal(false)}
          title="User Profile"
          size="md"
        >
          {selectedMatch?.otherUser && (
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={selectedMatch.otherUser.photoURL}
                  alt={selectedMatch.otherUser.firstName}
                  className="w-20 h-20 rounded-2xl object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {selectedMatch.otherUser.firstName} {selectedMatch.otherUser.lastName}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    {selectedMatch.otherUser.isVerified && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-md">
                        <FiCheck className="text-xs" />
                        Verified
                      </span>
                    )}
                    {selectedMatch.otherUser.isUFVStudent && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded-md">
                        <FaGraduationCap className="text-xs" />
                        UFV Student
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <p className="text-2xl font-bold text-primary-500">
                    {selectedMatch.otherUser.rating.toFixed(1)}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">Rating</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <p className="text-2xl font-bold text-primary-500">
                    {selectedMatch.otherUser.ridesCompleted}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">Rides</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                  <p className="text-2xl font-bold text-primary-500">
                    {selectedMatch.otherUser.ridesOffered}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">Offered</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Bio</h4>
                <p className="text-gray-600">{selectedMatch.otherUser.bio}</p>
              </div>

              {selectedMatch.otherUser.preferences && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Preferences</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                      🎵 {selectedMatch.otherUser.preferences.musicPreference}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                      💬 {selectedMatch.otherUser.preferences.chattiness}
                    </span>
                    {selectedMatch.otherUser.preferences.pets && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                        🐾 Pet friendly
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}
