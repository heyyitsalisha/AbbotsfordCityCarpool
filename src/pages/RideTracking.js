/**
 * ============================================
 * RIDE TRACKING PAGE
 * ============================================
 * 
 * Live ride tracking with:
 * - Map display
 * - ETA updates
 * - Driver/rider info
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiPhone, FiMessageSquare, FiMapPin, FiClock, FiUser } from 'react-icons/fi';
import { FaCar } from 'react-icons/fa';

export default function RideTracking() {
  const { rideId } = useParams();
  const navigate = useNavigate();
  const [rideStatus, setRideStatus] = useState('en_route'); // en_route, arriving, completed
  const [eta, setEta] = useState(12); // minutes

  // Simulate ETA countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setEta(prev => {
        if (prev <= 1) {
          setRideStatus('arriving');
          return 0;
        }
        return prev - 1;
      });
    }, 60000); // Update every minute for demo

    return () => clearInterval(interval);
  }, []);

  // Mock ride data
  const rideData = {
    driver: {
      name: 'Sarah Johnson',
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      rating: 4.9,
      car: 'Toyota Camry',
      plate: 'ABC 123'
    },
    pickup: 'Clearbrook',
    dropoff: 'UFV Abbotsford Campus',
    time: '8:00 AM'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Map Placeholder */}
      <div className="h-64 sm:h-80 bg-gray-300 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <FiMapPin className="text-4xl text-primary-500 mx-auto mb-2" />
            <p className="text-gray-600">Map would display here</p>
            <p className="text-sm text-gray-500">Requires Google Maps API key</p>
          </div>
        </div>
        
        {/* ETA Badge */}
        <div className="absolute top-4 left-4 bg-white rounded-xl shadow-lg px-4 py-2">
          <div className="flex items-center gap-2">
            <FiClock className="text-primary-500" />
            <div>
              <p className="text-xs text-gray-500">ETA</p>
              <p className="font-bold text-gray-800">
                {eta > 0 ? `${eta} min` : 'Arriving!'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Ride Info */}
      <div className="max-w-2xl mx-auto px-4 -mt-8 relative">
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          {/* Status Bar */}
          <div className={`px-6 py-3 ${
            rideStatus === 'arriving' 
              ? 'bg-green-500' 
              : rideStatus === 'completed'
              ? 'bg-gray-500'
              : 'bg-primary-500'
          } text-white flex items-center justify-between`}>
            <div className="flex items-center gap-2">
              <FaCar />
              <span className="font-medium">
                {rideStatus === 'arriving' 
                  ? 'Driver is arriving!' 
                  : rideStatus === 'completed'
                  ? 'Ride completed'
                  : 'Driver en route'}
              </span>
            </div>
            <span className="text-sm text-white/80">
              {eta > 0 ? `${eta} min away` : 'Here!'}
            </span>
          </div>

          {/* Driver Info */}
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={rideData.driver.photo}
                alt={rideData.driver.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {rideData.driver.name}
                </h3>
                <p className="text-sm text-gray-600">
                  ⭐ {rideData.driver.rating} • {rideData.driver.car}
                </p>
                <p className="text-sm text-gray-500">
                  Plate: {rideData.driver.plate}
                </p>
              </div>
            </div>

            {/* Route */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                  <FiMapPin className="text-primary-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Pickup</p>
                  <p className="font-medium text-gray-800">{rideData.pickup}</p>
                </div>
              </div>
              <div className="ml-4 border-l-2 border-dashed border-gray-200 h-4" />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <FiMapPin className="text-red-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Drop-off</p>
                  <p className="font-medium text-gray-800">{rideData.dropoff}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors">
                <FiPhone />
                Call Driver
              </button>
              <button 
                onClick={() => navigate('/messages')}
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                <FiMessageSquare />
                Message
              </button>
            </div>
          </div>
        </div>

        {/* Safety Tip */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-700">
            <strong>Safety tip:</strong> Always verify the driver's name and license plate before getting in. 
            Share your trip details with a friend or family member.
          </p>
        </div>
      </div>
    </div>
  );
}
