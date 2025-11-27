/**
 * ============================================
 * PROFILE PAGE
 * ============================================
 * 
 * User profile with:
 * - Profile editing
 * - Stats display
 * - Gift system
 * - Cash out
 */

import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Modal from '../components/Modal';
import { 
  FiEdit2, 
  FiStar, 
  FiDollarSign,
  FiCheck,
  FiCamera,
  FiAward
} from 'react-icons/fi';
import { FaCar, FaGraduationCap, FaGift } from 'react-icons/fa';
import { toast } from 'react-toastify';

export default function Profile() {
  const { userProfile, updateUserProfile, isDemoMode } = useAuth();
  const [editing, setEditing] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: userProfile?.firstName || '',
    lastName: userProfile?.lastName || '',
    phone: userProfile?.phone || '',
    bio: userProfile?.bio || ''
  });

  // Gift options
  const giftOptions = [
    { id: 1, name: 'Cookie', icon: '🍪', price: 1 },
    { id: 2, name: 'Coffee', icon: '☕', price: 4 },
    { id: 3, name: 'Muffin', icon: '🧁', price: 3 },
    { id: 4, name: 'Donut', icon: '🍩', price: 2 },
    { id: 5, name: 'Sandwich', icon: '🥪', price: 5 },
    { id: 6, name: 'Lunch', icon: '🍱', price: 10 },
    { id: 7, name: 'Flowers', icon: '💐', price: 15 },
    { id: 8, name: 'Dinner', icon: '🍝', price: 20 },
    { id: 9, name: 'Groceries', icon: '🛒', price: 30 },
    { id: 10, name: 'Gas Tank', icon: '⛽', price: 50 }
  ];

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSave = async () => {
    try {
      await updateUserProfile(formData);
      setEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handleCashOut = () => {
    if ((userProfile?.credits || 0) < 10) {
      toast.error('Minimum cash out amount is $10');
      return;
    }
    toast.success(`Cash out request submitted for $${userProfile?.credits}!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Card */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden mb-6">
          {/* Cover */}
          <div className="h-32 bg-gradient-to-br from-primary-500 to-primary-600" />
          
          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-12">
              {/* Avatar */}
              <div className="relative">
                <img
                  src={userProfile?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=default`}
                  alt="Profile"
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg"
                />
                {editing && (
                  <button className="absolute bottom-0 right-0 p-2 bg-primary-500 text-white rounded-lg shadow-md hover:bg-primary-600">
                    <FiCamera className="text-sm" />
                  </button>
                )}
              </div>

              {/* Name & Badges */}
              <div className="flex-1">
                {editing ? (
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="px-3 py-2 border border-gray-300 rounded-lg w-32"
                      placeholder="First name"
                    />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="px-3 py-2 border border-gray-300 rounded-lg w-32"
                      placeholder="Last name"
                    />
                  </div>
                ) : (
                  <h1 className="text-2xl font-bold text-gray-800">
                    {userProfile?.firstName} {userProfile?.lastName}
                  </h1>
                )}
                <p className="text-gray-600">{userProfile?.email}</p>
                
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {userProfile?.isVerified && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                      <FiCheck className="text-xs" />
                      Verified
                    </span>
                  )}
                  {userProfile?.isUFVStudent && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                      <FaGraduationCap className="text-xs" />
                      UFV Student
                    </span>
                  )}
                  {isDemoMode && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium">
                      🎭 Demo
                    </span>
                  )}
                </div>
              </div>

              {/* Edit Button */}
              <div className="sm:ml-auto">
                {editing ? (
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditing(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    <FiEdit2 className="text-sm" />
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-card p-5 text-center">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <FaCar className="text-primary-500" />
            </div>
            <p className="text-3xl font-bold text-gray-800">{userProfile?.ridesCompleted || 0}</p>
            <p className="text-sm text-gray-600">Rides Completed</p>
          </div>

          <div className="bg-white rounded-xl shadow-card p-5 text-center">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <FiStar className="text-yellow-500" />
            </div>
            <p className="text-3xl font-bold text-gray-800">{userProfile?.rating?.toFixed(1) || '5.0'}</p>
            <p className="text-sm text-gray-600">Rating</p>
          </div>

          <div className="bg-white rounded-xl shadow-card p-5 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <FiDollarSign className="text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-800">${userProfile?.credits || 0}</p>
            <p className="text-sm text-gray-600">Credits</p>
          </div>

          <div className="bg-white rounded-xl shadow-card p-5 text-center">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <FiAward className="text-purple-500" />
            </div>
            <p className="text-3xl font-bold text-gray-800">{userProfile?.ridesOffered || 0}</p>
            <p className="text-sm text-gray-600">Rides Offered</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Contact Info */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h2>
            
            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 resize-none"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-gray-800">{userProfile?.phone || 'Not provided'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Bio</p>
                  <p className="text-gray-800">{userProfile?.bio || 'No bio yet'}</p>
                </div>
              </div>
            )}
          </div>

          {/* Credits & Cash Out */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Credits & Earnings</h2>
            
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 text-white mb-4">
              <p className="text-sm text-white/80 mb-1">Available Balance</p>
              <p className="text-4xl font-bold">${userProfile?.credits || 0}</p>
            </div>

            <button
              onClick={handleCashOut}
              disabled={(userProfile?.credits || 0) < 10}
              className="w-full py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cash Out (Min. $10)
            </button>

            <p className="text-xs text-gray-500 text-center mt-3">
              Credits are earned when riders thank you with gifts. Cash out via e-transfer within 3-5 business days.
            </p>
          </div>
        </div>

        {/* Gift Options */}
        <div className="mt-6 bg-white rounded-2xl shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Thank You Gifts</h2>
            <button
              onClick={() => setShowGiftModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-lg font-medium hover:bg-primary-200 transition-colors"
            >
              <FaGift />
              View Gifts
            </button>
          </div>
          <p className="text-gray-600">
            Show appreciation to your drivers with small gifts. All proceeds go directly to them!
          </p>
        </div>

        {/* Gift Modal */}
        <Modal
          isOpen={showGiftModal}
          onClose={() => setShowGiftModal(false)}
          title="Thank You Gift Options"
          size="lg"
        >
          <div className="p-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {giftOptions.map((gift) => (
                <button
                  key={gift.id}
                  onClick={() => {
                    toast.success(`${gift.name} gift selected! Choose a driver to send it to.`);
                    setShowGiftModal(false);
                  }}
                  className="p-4 border border-gray-200 rounded-xl text-center hover:border-primary-500 hover:bg-primary-50 transition-all"
                >
                  <span className="text-3xl block mb-2">{gift.icon}</span>
                  <p className="font-medium text-gray-800 text-sm">{gift.name}</p>
                  <p className="text-primary-600 font-bold">${gift.price}</p>
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">
              All amounts go directly to drivers. They can cash out at $10 minimum.
            </p>
          </div>
        </Modal>
      </div>
    </div>
  );
}
