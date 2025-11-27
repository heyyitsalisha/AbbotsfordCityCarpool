/**
 * ============================================
 * DEMO SELECT PAGE
 * ============================================
 * 
 * Allows judges/users to select which demo
 * profile they want to use for testing.
 * Each profile has different data for realistic testing.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FiCheck, FiStar, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { FaGraduationCap, FaCar } from 'react-icons/fa';
import { toast } from 'react-toastify';

export default function DemoSelect() {
  const { loginAsDemo, DEMO_PROFILES } = useAuth();
  const navigate = useNavigate();
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Convert profiles object to array
  const profiles = Object.values(DEMO_PROFILES);

  const handleSelectUser = async () => {
    if (!selectedUser) {
      toast.error('Please select a demo profile');
      return;
    }

    setLoading(true);
    try {
      await loginAsDemo(selectedUser);
      toast.success('Welcome to Demo Mode!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to start demo mode');
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-4">
            <span className="text-lg">🎭</span>
            <span className="font-medium">Demo Mode</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Choose Your Demo Profile
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select a profile to explore the app. Each profile has different rides and matches 
            for realistic testing.
          </p>
        </div>

        {/* Profile Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              onClick={() => setSelectedUser(profile.id)}
              className={`relative bg-white rounded-2xl p-6 cursor-pointer transition-all duration-200 ${
                selectedUser === profile.id
                  ? 'ring-2 ring-primary-500 shadow-lg'
                  : 'shadow-card hover:shadow-card-hover'
              }`}
            >
              {/* Selection Indicator */}
              {selectedUser === profile.id && (
                <div className="absolute top-4 right-4 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                  <FiCheck className="text-white" />
                </div>
              )}

              {/* Profile Header */}
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={profile.photoURL}
                  alt={profile.firstName}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {profile.firstName} {profile.lastName}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <FiStar className="text-yellow-500" />
                      <span>{profile.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <span className="text-sm text-gray-600">
                      {profile.ridesCompleted} rides
                    </span>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {profile.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs font-medium">
                    <FiCheck className="text-xs" />
                    Verified
                  </span>
                )}
                {profile.isUFVStudent && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs font-medium">
                    <FaGraduationCap className="text-xs" />
                    UFV Student
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary-100 text-primary-700 rounded-md text-xs font-medium">
                  <FaCar className="text-xs" />
                  {profile.ridesOffered} rides offered
                </span>
              </div>

              {/* Bio */}
              <p className="text-sm text-gray-600 mb-4">
                {profile.bio}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <span className="font-medium text-primary-600">${profile.credits}</span>
                  <span>credits</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <h3 className="font-semibold text-blue-800 mb-2">💡 Demo Features</h3>
          <ul className="space-y-2 text-sm text-blue-700">
            <li className="flex items-start gap-2">
              <FiCheck className="mt-0.5 flex-shrink-0" />
              <span>Full functionality - create rides, match, and more</span>
            </li>
            <li className="flex items-start gap-2">
              <FiCheck className="mt-0.5 flex-shrink-0" />
              <span>Live chat coming soon - demo shows UI preview</span>
            </li>
            <li className="flex items-start gap-2">
              <FiCheck className="mt-0.5 flex-shrink-0" />
              <span>No account creation required</span>
            </li>
            <li className="flex items-start gap-2">
              <FiCheck className="mt-0.5 flex-shrink-0" />
              <span>Pre-loaded with sample rides and matches</span>
            </li>
          </ul>
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={handleSelectUser}
            disabled={!selectedUser || loading}
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:bg-primary-600 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Starting Demo...
              </>
            ) : (
              <>
                Continue as {selectedUser ? DEMO_PROFILES[selectedUser]?.firstName : 'Selected User'}
                <FiArrowRight />
              </>
            )}
          </button>
          
          <p className="mt-4 text-sm text-gray-500">
            You can switch profiles anytime by logging out and re-entering demo mode.
          </p>
        </div>
      </div>
    </div>
  );
}
