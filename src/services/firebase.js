/**
 * ============================================
 * FIREBASE CONFIGURATION
 * ============================================
 * 
 * INSTRUCTIONS:
 * 1. Go to Firebase Console (https://console.firebase.google.com/)
 * 2. Create or select your project
 * 3. Go to Project Settings → Your Apps → Web App
 * 4. Copy your config and paste it below
 * 
 * REQUIRED FIREBASE SERVICES:
 * - Authentication (Email/Password)
 * - Firestore Database
 * - Storage
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// ===========================================
// PASTE YOUR FIREBASE CONFIG HERE
// ===========================================
const firebaseConfig = {
  apiKey: "AIzaSyCNwuGNr5gkfVXy0qqzfuY6YJzYAEegHn0",
  authDomain: "abbotsford-city-carpool.firebaseapp.com",
  projectId: "abbotsford-city-carpool",
  storageBucket: "abbotsford-city-carpool.firebasestorage.app",
  messagingSenderId: "938975193890",
  appId: "1:938975193890:web:258c892dd0baf75a61d37b",
  measurementId: "G-VC65M5C9WZ"
};
// ===========================================

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
