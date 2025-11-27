/**
 * ============================================
 * OFFER RIDE PAGE
 * ============================================
 * 
 * Form for drivers to offer rides with:
 * - Location selection
 * - Date/time picker
 * - Available seats
 * - Preferences
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FiMapPin, 
  FiCalendar, 
  FiClock, 
  FiUsers,
  FiCheck,
  FiArrowRight
} from 'react-icons/fi';
import { FaCar } from 'react-icons/fa';
import { toast } from 'react-toastify';

export default function OfferRide() {
  const { addRide } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fromLocation: '',
    toLocation: '',
    date: '',
    time: '',
    availableSeats: '1',
    notes: '',
    flexibleTime: false,
    recurring: false
  });

  // Common locations in Abbotsford
  const locations = [
    'UFV Abbotsford Campus',
    'UFV Chilliwack Campus',
    'Clearbrook',
    'Mill Lake',
    'Abbotsford Centre',
    'SevenOaks Shopping Centre',
    'Highstreet Shopping Centre',
    'Downtown Abbotsford',
    'Matsqui Recreation Centre',
    'Abbotsford Airport',
    'Abbotsford Regional Hospital',
    'McCallum Junction',
    'Sumas Mountain',
    'Langley (BC)',
    'Mission (BC)',
    'Chilliwack',
    'Surrey Central'
  ];

  // Get minimum date (today) and time (10 mins from now)
  const getMinDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const getMinTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 10);
    return now.toTimeString().slice(0, 5);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fromLocation || !formData.toLocation) {
      toast.error('Please select both pickup and drop-off locations');
      return;
    }

    if (formData.fromLocation === formData.toLocation) {
      toast.error('Pickup and drop-off locations cannot be the same');
      return;
    }

    if (!formData.date || !formData.time) {
      toast.error('Please select date and time');
      return;
    }

    setLoading(true);
    try {
      await addRide({
        type: 'offer',
        fromLocation: formData.fromLocation,
        toLocation: formData.toLocation,
        date: formData.date,
        time: formData.time,
        availableSeats: parseInt(formData.availableSeats),
        notes: formData.notes,
        flexibleTime: formData.flexibleTime,
        recurring: formData.recurring
      });

      toast.success('Ride offer posted! We\'ll notify you when we find matches.');
      navigate('/matches');
    } catch (error) {
      console.error(error);
      toast.error('Failed to post ride. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FaCar className="text-3xl text-primary-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Offer a Ride
          </h1>
          <p className="text-gray-600">
            Share your journey and help someone get where they need to go
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* From Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pickup Location <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiMapPin className="text-primary-500" />
                </div>
                <select
                  name="fromLocation"
                  value={formData.fromLocation}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none bg-white"
                  required
                >
                  <option value="">Select starting location</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* To Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Drop-off Location <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiMapPin className="text-red-500" />
                </div>
                <select
                  name="toLocation"
                  value={formData.toLocation}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none bg-white"
                  required
                >
                  <option value="">Select destination</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FiCalendar className="text-gray-400" />
                  </div>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={getMinDate()}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FiClock className="text-gray-400" />
                  </div>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Flexible Time Toggle */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  name="flexibleTime"
                  checked={formData.flexibleTime}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className={`w-11 h-6 rounded-full transition-colors ${formData.flexibleTime ? 'bg-primary-500' : 'bg-gray-300'}`}>
                  <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${formData.flexibleTime ? 'translate-x-5' : ''}`} />
                </div>
              </div>
              <span className="text-gray-700">I'm flexible with timing (±30 minutes)</span>
            </label>

            {/* Available Seats */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Available Seats <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiUsers className="text-gray-400" />
                </div>
                <select
                  name="availableSeats"
                  value={formData.availableSeats}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none bg-white"
                  required
                >
                  <option value="1">1 seat</option>
                  <option value="2">2 seats</option>
                  <option value="3">3 seats</option>
                  <option value="4">4 seats</option>
                  <option value="5">5+ seats</option>
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                placeholder="Any stops along the way? Preferences? Let riders know..."
              />
            </div>

            {/* Info Box */}
            <div className="bg-primary-50 border border-primary-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <FiCheck className="text-primary-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-700">
                  <p className="font-medium mb-1">How matching works:</p>
                  <p>We'll automatically find riders heading your way. You'll get notified when matches are found, and you can chat to coordinate details!</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 bg-primary-500 text-white rounded-xl font-semibold text-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Posting Ride...
                </>
              ) : (
                <>
                  Post Ride Offer
                  <FiArrowRight />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
