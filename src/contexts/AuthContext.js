/**
 * ============================================
 * AUTH CONTEXT - Authentication & User State
 * ============================================
 * 
 * This context handles:
 * - User authentication (real Firebase + demo mode)
 * - User profile management
 * - Demo mode with full functionality
 * - Real-time data syncing for multi-user demo
 */

import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  sendEmailVerification
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  onSnapshot,
  query,
  where,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db } from '../services/firebase';

// Create context
const AuthContext = createContext();

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Demo user profiles for testing
const DEMO_PROFILES = {
  'demo-user-1': {
    id: 'demo-user-1',
    firstName: 'Alex',
    lastName: 'Demo',
    email: 'alex.demo@test.com',
    phone: '(604) 555-0101',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=b6e3f4',
    isVerified: true,
    isUFVStudent: true,
    studentEmail: 'alex.demo@student.ufv.ca',
    bio: 'UFV Computer Science student. Love carpooling to campus!',
    rating: 4.9,
    ridesCompleted: 24,
    ridesOffered: 15,
    credits: 45,
    createdAt: '2024-01-15T10:00:00Z',
    preferences: {
      musicPreference: 'Any',
      chattiness: 'Friendly',
      smoking: false,
      pets: true
    }
  },
  'demo-user-2': {
    id: 'demo-user-2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.j@test.com',
    phone: '(604) 555-0102',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=ffd5dc',
    isVerified: true,
    isUFVStudent: true,
    studentEmail: 'sarah.johnson@student.ufv.ca',
    bio: 'Business student at UFV. Always happy to share a ride!',
    rating: 5.0,
    ridesCompleted: 32,
    ridesOffered: 28,
    credits: 120,
    createdAt: '2024-02-01T10:00:00Z',
    preferences: {
      musicPreference: 'Pop/Top 40',
      chattiness: 'Very chatty',
      smoking: false,
      pets: true
    }
  },
  'demo-user-3': {
    id: 'demo-user-3',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.c@test.com',
    phone: '(604) 555-0103',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael&backgroundColor=c0aede',
    isVerified: true,
    isUFVStudent: false,
    bio: 'Local Abbotsford resident. Work downtown, happy to help students!',
    rating: 4.8,
    ridesCompleted: 45,
    ridesOffered: 42,
    credits: 200,
    createdAt: '2024-01-01T10:00:00Z',
    preferences: {
      musicPreference: 'Podcasts',
      chattiness: 'Quiet preferred',
      smoking: false,
      pets: false
    }
  },
  'demo-user-4': {
    id: 'demo-user-4',
    firstName: 'Emma',
    lastName: 'Williams',
    email: 'emma.w@test.com',
    phone: '(604) 555-0104',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma&backgroundColor=d1fae5',
    isVerified: true,
    isUFVStudent: true,
    studentEmail: 'emma.williams@student.ufv.ca',
    bio: 'Environmental Science major. Passionate about reducing carbon footprint!',
    rating: 4.95,
    ridesCompleted: 18,
    ridesOffered: 12,
    credits: 35,
    createdAt: '2024-03-01T10:00:00Z',
    preferences: {
      musicPreference: 'Indie/Alternative',
      chattiness: 'Friendly',
      smoking: false,
      pets: true
    }
  }
};

// Auth Provider Component
export function AuthProvider({ children }) {
  // State
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoUserId, setDemoUserId] = useState(null);
  
  // Demo data state (shared across demo users via localStorage)
  const [demoRides, setDemoRides] = useState([]);
  const [demoMatches, setDemoMatches] = useState([]);
  const [demoMessages, setDemoMessages] = useState([]);
  const [demoConversations, setDemoConversations] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // ============================================
  // DEMO DATA SYNC (for multi-device testing)
  // ============================================
  
  // Initialize demo data from localStorage or defaults
  const initializeDemoData = useCallback((userId) => {
    try {
      // Check localStorage for existing demo data
      const storedRides = localStorage.getItem('demoRides');
      const storedMatches = localStorage.getItem('demoMatches');
      const storedMessages = localStorage.getItem('demoMessages');
      const storedConversations = localStorage.getItem('demoConversations');

      let rides = [];
      if (storedRides) {
        rides = JSON.parse(storedRides);
        setDemoRides(rides);
      } else {
        // Initialize with sample rides
        rides = generateInitialDemoRides();
        setDemoRides(rides);
        localStorage.setItem('demoRides', JSON.stringify(rides));
      }

      if (storedMatches) {
        setDemoMatches(JSON.parse(storedMatches));
      } else {
        // Generate initial matches for this user
        const initialMatches = generateInitialMatches(userId, rides);
        setDemoMatches(initialMatches);
        localStorage.setItem('demoMatches', JSON.stringify(initialMatches));
      }

      if (storedMessages) {
        setDemoMessages(JSON.parse(storedMessages));
      } else {
        // Generate initial messages
        const initialMessages = generateInitialMessages();
        setDemoMessages(initialMessages);
        localStorage.setItem('demoMessages', JSON.stringify(initialMessages));
      }

      if (storedConversations) {
        setDemoConversations(JSON.parse(storedConversations));
      } else {
        // Generate initial conversations
        const initialConvos = generateInitialConversations(userId);
        setDemoConversations(initialConvos);
        localStorage.setItem('demoConversations', JSON.stringify(initialConvos));
      }
    } catch (error) {
      console.error('Error initializing demo data:', error);
    }
  }, []);

  // Generate initial matches for demo
  const generateInitialMatches = (userId, rides) => {
    const otherUserRides = rides.filter(r => r.userId !== userId);
    return otherUserRides.map((ride, index) => ({
      id: `match-init-${index}`,
      userId: userId,
      matchedUserId: ride.userId,
      rideId: `user-ride-${index}`,
      matchedRideId: ride.id,
      compatibility: 85 + Math.floor(Math.random() * 15),
      matchType: Math.random() > 0.5 ? 'exact' : 'partial',
      status: 'pending',
      createdAt: new Date().toISOString()
    }));
  };

  // Generate initial conversations
  const generateInitialConversations = (userId) => {
    const otherUsers = ['demo-user-1', 'demo-user-2', 'demo-user-3', 'demo-user-4'].filter(id => id !== userId);
    return [{
      id: 'convo-init-1',
      participants: [userId, otherUsers[0]],
      matchId: 'match-init-0',
      lastMessage: 'Hi! Looking forward to carpooling!',
      lastMessageTime: new Date().toISOString(),
      createdAt: new Date().toISOString()
    }];
  };

  // Generate initial messages
  const generateInitialMessages = () => {
    return [{
      id: 'msg-init-1',
      conversationId: 'convo-init-1',
      senderId: 'demo-user-2',
      text: 'Hi! Looking forward to carpooling!',
      timestamp: new Date().toISOString(),
      read: false
    }];
  };

  // Generate initial demo rides
  const generateInitialDemoRides = () => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const dayAfter = new Date(now);
    dayAfter.setDate(dayAfter.getDate() + 2);

    return [
      {
        id: 'ride-1',
        userId: 'demo-user-2',
        type: 'offer',
        fromLocation: 'Clearbrook',
        toLocation: 'UFV Abbotsford Campus',
        date: tomorrow.toISOString().split('T')[0],
        time: '08:00',
        availableSeats: 3,
        notes: 'Daily commute to campus. Happy to pick up along the way!',
        flexibleTime: true,
        status: 'active',
        createdAt: now.toISOString()
      },
      {
        id: 'ride-2',
        userId: 'demo-user-3',
        type: 'offer',
        fromLocation: 'Mill Lake',
        toLocation: 'Downtown Abbotsford',
        date: tomorrow.toISOString().split('T')[0],
        time: '09:00',
        availableSeats: 2,
        notes: 'Heading to work downtown. Can make stops.',
        flexibleTime: true,
        status: 'active',
        createdAt: now.toISOString()
      },
      {
        id: 'ride-3',
        userId: 'demo-user-4',
        type: 'request',
        fromLocation: 'Abbotsford Centre',
        toLocation: 'UFV Abbotsford Campus',
        date: dayAfter.toISOString().split('T')[0],
        time: '10:00',
        passengers: 1,
        notes: 'Need ride for morning class',
        flexibleTime: true,
        status: 'active',
        createdAt: now.toISOString()
      }
    ];
  };

  // Sync demo data to localStorage whenever it changes
  useEffect(() => {
    if (isDemoMode) {
      localStorage.setItem('demoRides', JSON.stringify(demoRides));
    }
  }, [demoRides, isDemoMode]);

  useEffect(() => {
    if (isDemoMode) {
      localStorage.setItem('demoMatches', JSON.stringify(demoMatches));
    }
  }, [demoMatches, isDemoMode]);

  useEffect(() => {
    if (isDemoMode) {
      localStorage.setItem('demoMessages', JSON.stringify(demoMessages));
    }
  }, [demoMessages, isDemoMode]);

  useEffect(() => {
    if (isDemoMode) {
      localStorage.setItem('demoConversations', JSON.stringify(demoConversations));
    }
  }, [demoConversations, isDemoMode]);

  // Poll for updates from other demo users (simulates real-time)
  useEffect(() => {
    if (!isDemoMode) return;

    const pollInterval = setInterval(() => {
      try {
        const storedRides = localStorage.getItem('demoRides');
        const storedMatches = localStorage.getItem('demoMatches');
        const storedMessages = localStorage.getItem('demoMessages');
        const storedConversations = localStorage.getItem('demoConversations');

        if (storedRides) {
          const parsed = JSON.parse(storedRides);
          if (JSON.stringify(parsed) !== JSON.stringify(demoRides)) {
            setDemoRides(parsed);
          }
        }
        if (storedMatches) {
          const parsed = JSON.parse(storedMatches);
          if (JSON.stringify(parsed) !== JSON.stringify(demoMatches)) {
            setDemoMatches(parsed);
          }
        }
        if (storedMessages) {
          const parsed = JSON.parse(storedMessages);
          if (JSON.stringify(parsed) !== JSON.stringify(demoMessages)) {
            setDemoMessages(parsed);
          }
        }
        if (storedConversations) {
          const parsed = JSON.parse(storedConversations);
          if (JSON.stringify(parsed) !== JSON.stringify(demoConversations)) {
            setDemoConversations(parsed);
          }
        }
      } catch (error) {
        console.error('Error polling demo data:', error);
      }
    }, 1000); // Poll every second

    return () => clearInterval(pollInterval);
  }, [isDemoMode, demoRides, demoMatches, demoMessages, demoConversations]);

  // ============================================
  // AUTHENTICATION FUNCTIONS
  // ============================================

  // Sign up with email and password
  async function signup(email, password, profileData) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Send verification email
      await sendEmailVerification(userCredential.user);
      
      // Check if UFV student email
      const isUFVStudent = email.toLowerCase().endsWith('@student.ufv.ca');
      
      // Create user profile in Firestore
      const profile = {
        ...profileData,
        id: userCredential.user.uid,
        email: email,
        isUFVStudent,
        studentEmail: isUFVStudent ? email : null,
        isVerified: false,
        createdAt: serverTimestamp(),
        ridesCompleted: 0,
        ridesOffered: 0,
        rating: 0,
        credits: 0,
        preferences: {
          musicPreference: 'Any',
          chattiness: 'Friendly',
          smoking: false,
          pets: true
        }
      };

      await setDoc(doc(db, 'users', userCredential.user.uid), profile);
      
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  }

  // Login with email and password
  async function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // Login as demo user (select which demo profile to use)
  async function loginAsDemo(userId = 'demo-user-1') {
    const profile = DEMO_PROFILES[userId];
    if (!profile) {
      throw new Error('Invalid demo user');
    }

    // Clear old demo data to get fresh matches
    localStorage.removeItem('demoMatches');
    localStorage.removeItem('demoConversations');
    localStorage.removeItem('demoMessages');

    setIsDemoMode(true);
    setDemoUserId(userId);
    setCurrentUser({ uid: userId, email: profile.email });
    setUserProfile(profile);
    initializeDemoData(userId);
    setLoading(false);
  }

  // Logout
  async function logout() {
    if (isDemoMode) {
      setIsDemoMode(false);
      setDemoUserId(null);
      setCurrentUser(null);
      setUserProfile(null);
      setDemoRides([]);
      setDemoMatches([]);
      setDemoMessages([]);
      setDemoConversations([]);
      return;
    }
    return signOut(auth);
  }

  // Fetch user profile from Firestore
  async function fetchUserProfile(uid) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return { id: userDoc.id, ...userDoc.data() };
      }
      return null;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return null;
    }
  }

  // Update user profile
  async function updateUserProfile(updates) {
    if (isDemoMode) {
      const updatedProfile = { ...userProfile, ...updates };
      setUserProfile(updatedProfile);
      DEMO_PROFILES[demoUserId] = updatedProfile;
      return;
    }

    if (currentUser) {
      await updateDoc(doc(db, 'users', currentUser.uid), updates);
      setUserProfile(prev => ({ ...prev, ...updates }));
    }
  }

  // Get demo user profile by ID
  function getDemoProfile(userId) {
    return DEMO_PROFILES[userId] || null;
  }

  // Get all demo profiles (for matching display)
  function getAllDemoProfiles() {
    return DEMO_PROFILES;
  }

  // ============================================
  // RIDE FUNCTIONS
  // ============================================

  // Add a new ride (offer or request)
  async function addRide(rideData) {
    const ride = {
      ...rideData,
      id: `ride-${Date.now()}`,
      userId: isDemoMode ? demoUserId : currentUser?.uid,
      status: 'active',
      createdAt: new Date().toISOString()
    };

    if (isDemoMode) {
      const updatedRides = [...demoRides, ride];
      setDemoRides(updatedRides);
      localStorage.setItem('demoRides', JSON.stringify(updatedRides));
      
      // Auto-generate matches
      setTimeout(() => generateMatchesForRide(ride), 500);
      
      return ride;
    }

    // Real mode - save to Firebase
    const docRef = await addDoc(collection(db, 'rides'), ride);
    return { ...ride, id: docRef.id };
  }

  // Get rides for current user
  function getUserRides() {
    const userId = isDemoMode ? demoUserId : currentUser?.uid;
    return demoRides.filter(ride => ride.userId === userId);
  }

  // Get all active rides (for matching)
  function getAllActiveRides() {
    return demoRides.filter(ride => ride.status === 'active');
  }

  // Cancel a ride
  async function cancelRide(rideId) {
    if (isDemoMode) {
      const updatedRides = demoRides.map(ride => 
        ride.id === rideId ? { ...ride, status: 'cancelled' } : ride
      );
      setDemoRides(updatedRides);
      localStorage.setItem('demoRides', JSON.stringify(updatedRides));
      return;
    }

    await updateDoc(doc(db, 'rides', rideId), { status: 'cancelled' });
  }

  // ============================================
  // MATCHING FUNCTIONS
  // ============================================

  // Generate matches for a new ride
  function generateMatchesForRide(newRide) {
    const userId = isDemoMode ? demoUserId : currentUser?.uid;
    const otherRides = demoRides.filter(ride => 
      ride.userId !== userId && 
      ride.status === 'active' &&
      ride.type !== newRide.type // Offers match with requests and vice versa
    );

    const newMatches = [];

    otherRides.forEach(otherRide => {
      // Check location compatibility
      const locationMatch = 
        (newRide.fromLocation === otherRide.fromLocation && newRide.toLocation === otherRide.toLocation) ||
        newRide.fromLocation === otherRide.fromLocation ||
        newRide.toLocation === otherRide.toLocation;

      // Check date compatibility
      const dateMatch = newRide.date === otherRide.date;

      // Check time compatibility (within 1 hour)
      const timeDiff = Math.abs(
        parseInt(newRide.time.replace(':', '')) - parseInt(otherRide.time.replace(':', ''))
      );
      const timeMatch = timeDiff <= 100 || newRide.flexibleTime || otherRide.flexibleTime;

      if (locationMatch && dateMatch && timeMatch) {
        // Calculate compatibility score
        let score = 50; // Base score for location match
        if (newRide.fromLocation === otherRide.fromLocation && newRide.toLocation === otherRide.toLocation) {
          score = 95;
        } else if (newRide.fromLocation === otherRide.fromLocation || newRide.toLocation === otherRide.toLocation) {
          score = 75;
        }
        if (timeDiff <= 30) score += 5;

        const match = {
          id: `match-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          userId: userId,
          matchedUserId: otherRide.userId,
          rideId: newRide.id,
          matchedRideId: otherRide.id,
          compatibility: score,
          matchType: score >= 90 ? 'exact' : 'partial',
          status: 'pending',
          createdAt: new Date().toISOString()
        };

        newMatches.push(match);
      }
    });

    if (newMatches.length > 0) {
      const updatedMatches = [...demoMatches, ...newMatches];
      setDemoMatches(updatedMatches);
      localStorage.setItem('demoMatches', JSON.stringify(updatedMatches));

      // Add notification
      addNotification({
        type: 'match',
        title: 'New Match Found!',
        message: `We found ${newMatches.length} potential carpool ${newMatches.length === 1 ? 'match' : 'matches'} for your ride!`,
        rideId: newRide.id
      });
    }
  }

  // Get matches for current user
  function getUserMatches() {
    const userId = isDemoMode ? demoUserId : currentUser?.uid;
    return demoMatches.filter(match => 
      match.userId === userId || match.matchedUserId === userId
    );
  }

  // Accept a match
  async function acceptMatch(matchId) {
    const updatedMatches = demoMatches.map(match => 
      match.id === matchId ? { ...match, status: 'accepted', acceptedAt: new Date().toISOString() } : match
    );
    setDemoMatches(updatedMatches);
    localStorage.setItem('demoMatches', JSON.stringify(updatedMatches));

    // Create conversation
    const match = demoMatches.find(m => m.id === matchId);
    if (match) {
      createConversation(match.userId, match.matchedUserId, matchId);
    }
  }

  // Decline a match
  async function declineMatch(matchId) {
    const updatedMatches = demoMatches.map(match => 
      match.id === matchId ? { ...match, status: 'declined' } : match
    );
    setDemoMatches(updatedMatches);
    localStorage.setItem('demoMatches', JSON.stringify(updatedMatches));
  }

  // ============================================
  // MESSAGING FUNCTIONS
  // ============================================

  // Create a conversation between two users
  function createConversation(user1Id, user2Id, matchId) {
    // Check if conversation already exists
    const existingConvo = demoConversations.find(c => 
      (c.participants.includes(user1Id) && c.participants.includes(user2Id))
    );

    if (existingConvo) return existingConvo;

    const conversation = {
      id: `convo-${Date.now()}`,
      participants: [user1Id, user2Id],
      matchId,
      lastMessage: null,
      lastMessageTime: null,
      createdAt: new Date().toISOString()
    };

    const updatedConvos = [...demoConversations, conversation];
    setDemoConversations(updatedConvos);
    localStorage.setItem('demoConversations', JSON.stringify(updatedConvos));

    return conversation;
  }

  // Get conversations for current user
  function getUserConversations() {
    const userId = isDemoMode ? demoUserId : currentUser?.uid;
    return demoConversations.filter(convo => 
      convo.participants.includes(userId)
    ).map(convo => {
      // Get the other user's profile
      const otherUserId = convo.participants.find(id => id !== userId);
      const otherUser = DEMO_PROFILES[otherUserId];
      
      // Get messages for this conversation
      const messages = demoMessages.filter(m => m.conversationId === convo.id);
      const lastMsg = messages[messages.length - 1];

      return {
        ...convo,
        otherUser,
        lastMessage: lastMsg?.text || 'Start a conversation!',
        lastMessageTime: lastMsg?.timestamp || convo.createdAt,
        unreadCount: messages.filter(m => m.senderId !== userId && !m.read).length
      };
    });
  }

  // Get messages for a conversation
  function getConversationMessages(conversationId) {
    return demoMessages.filter(m => m.conversationId === conversationId);
  }

  // Send a message
  function sendMessage(conversationId, text) {
    const userId = isDemoMode ? demoUserId : currentUser?.uid;
    
    const message = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: userId,
      text,
      timestamp: new Date().toISOString(),
      read: false
    };

    const updatedMessages = [...demoMessages, message];
    setDemoMessages(updatedMessages);
    localStorage.setItem('demoMessages', JSON.stringify(updatedMessages));

    // Update conversation's last message
    const updatedConvos = demoConversations.map(convo => 
      convo.id === conversationId 
        ? { ...convo, lastMessage: text, lastMessageTime: message.timestamp }
        : convo
    );
    setDemoConversations(updatedConvos);
    localStorage.setItem('demoConversations', JSON.stringify(updatedConvos));

    return message;
  }

  // Mark messages as read
  function markMessagesAsRead(conversationId) {
    const userId = isDemoMode ? demoUserId : currentUser?.uid;
    
    const updatedMessages = demoMessages.map(msg => 
      msg.conversationId === conversationId && msg.senderId !== userId
        ? { ...msg, read: true }
        : msg
    );
    setDemoMessages(updatedMessages);
    localStorage.setItem('demoMessages', JSON.stringify(updatedMessages));
  }

  // ============================================
  // NOTIFICATION FUNCTIONS
  // ============================================

  function addNotification(notification) {
    const newNotif = {
      id: `notif-${Date.now()}`,
      ...notification,
      read: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  }

  function markNotificationAsRead(notifId) {
    setNotifications(prev => 
      prev.map(n => n.id === notifId ? { ...n, read: true } : n)
    );
  }

  function clearNotifications() {
    setNotifications([]);
  }

  // ============================================
  // GIFT/CREDITS FUNCTIONS
  // ============================================

  async function sendGift(toUserId, amount, giftType) {
    const userId = isDemoMode ? demoUserId : currentUser?.uid;
    
    // Deduct from sender (in a real app, this would process payment)
    // Add to receiver
    if (isDemoMode && DEMO_PROFILES[toUserId]) {
      DEMO_PROFILES[toUserId].credits = (DEMO_PROFILES[toUserId].credits || 0) + amount;
      
      // Create a notification for the receiver
      // In real mode, this would trigger a push notification
    }

    return { success: true, amount, giftType };
  }

  // ============================================
  // AUTH STATE LISTENER
  // ============================================

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        const profile = await fetchUserProfile(user.uid);
        setUserProfile(profile);
      } else if (!isDemoMode) {
        setCurrentUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, [isDemoMode]);

  // ============================================
  // CONTEXT VALUE
  // ============================================

  const value = {
    // Auth state
    currentUser,
    userProfile,
    loading,
    isDemoMode,
    demoUserId,

    // Auth functions
    signup,
    login,
    loginAsDemo,
    logout,
    updateUserProfile,
    fetchUserProfile,
    getDemoProfile,
    getAllDemoProfiles,

    // Ride functions
    addRide,
    getUserRides,
    getAllActiveRides,
    cancelRide,
    demoRides,
    setDemoRides,

    // Match functions
    getUserMatches,
    acceptMatch,
    declineMatch,
    demoMatches,
    setDemoMatches,

    // Message functions
    getUserConversations,
    getConversationMessages,
    sendMessage,
    markMessagesAsRead,
    createConversation,
    demoMessages,
    demoConversations,

    // Notification functions
    notifications,
    addNotification,
    markNotificationAsRead,
    clearNotifications,

    // Gift functions
    sendGift,

    // Demo profiles
    DEMO_PROFILES
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
