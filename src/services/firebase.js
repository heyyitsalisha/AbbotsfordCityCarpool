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
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
// ===========================================

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
