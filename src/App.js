/**
 * ============================================
 * ABBOTSFORD CITY CARPOOL - Main App Component
 * ============================================
 * 
 * This is the main application component that handles:
 * - Routing configuration
 * - Layout structure
 * - Toast notifications
 * - PWA install prompt
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context
import { AuthProvider } from './contexts/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import LoadingScreen from './components/LoadingScreen';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DemoSelect from './pages/DemoSelect';
import Dashboard from './pages/Dashboard';
import OfferRide from './pages/OfferRide';
import RequestRide from './pages/RequestRide';
import BrowseRides from './pages/BrowseRides';
import Matches from './pages/Matches';
import Messages from './pages/Messages';
import RideTracking from './pages/RideTracking';
import Profile from './pages/Profile';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
  // State for PWA install prompt
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isAppLoading, setIsAppLoading] = useState(true);

  // Handle PWA install prompt
  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      // Prevent Chrome's default prompt
      e.preventDefault();
      // Save the event for later
      setDeferredPrompt(e);
      // Show our custom prompt after a delay
      setTimeout(() => setShowInstallPrompt(true), 3000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Simulate initial load
    const timer = setTimeout(() => setIsAppLoading(false), 1000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      clearTimeout(timer);
    };
  }, []);

  // Handle install
  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('User accepted install');
    }
    
    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  // Show loading screen initially
  if (isAppLoading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-gray-50">
          {/* Navigation */}
          <Navbar />

          {/* Main Content */}
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/demo-select" element={<DemoSelect />} />
              <Route path="/about" element={<About />} />

              {/* Protected Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/offer-ride" element={
                <ProtectedRoute>
                  <OfferRide />
                </ProtectedRoute>
              } />
              <Route path="/request-ride" element={
                <ProtectedRoute>
                  <RequestRide />
                </ProtectedRoute>
              } />
              <Route path="/browse-rides" element={
                <ProtectedRoute>
                  <BrowseRides />
                </ProtectedRoute>
              } />
              <Route path="/matches" element={
                <ProtectedRoute>
                  <Matches />
                </ProtectedRoute>
              } />
              <Route path="/messages" element={
                <ProtectedRoute>
                  <Messages />
                </ProtectedRoute>
              } />
              <Route path="/messages/:conversationId" element={
                <ProtectedRoute>
                  <Messages />
                </ProtectedRoute>
              } />
              <Route path="/ride-tracking/:rideId" element={
                <ProtectedRoute>
                  <RideTracking />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />

              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer />

          {/* Toast Notifications */}
          <ToastContainer
            position="top-right"
            autoClose={4000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />

          {/* PWA Install Prompt */}
          {showInstallPrompt && (
            <PWAInstallPrompt
              onInstall={handleInstall}
              onDismiss={() => setShowInstallPrompt(false)}
            />
          )}
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
