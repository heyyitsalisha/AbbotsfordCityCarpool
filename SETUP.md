# 🚀 QUICK SETUP GUIDE

Follow these steps to get your Abbotsford City Carpool running in 10 minutes!

## Step 1: Install Dependencies (2 min)

```bash
npm install
```

This installs all required packages including React, Firebase, Tailwind CSS, etc.

---

## Step 2: Set Up Firebase (5 min)

### 2.1 Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Name it "Abbotsford-Carpool"
4. Disable Google Analytics (optional)
5. Click "Create project"

### 2.2 Enable Authentication
1. In Firebase Console, click "Authentication"
2. Click "Get Started"
3. Click "Email/Password"
4. Enable it and click "Save"

### 2.3 Enable Firestore Database
1. Click "Firestore Database" in sidebar
2. Click "Create database"
3. Choose "Start in test mode"
4. Select location: us-central1 (or closest to you)
5. Click "Enable"

### 2.4 Enable Storage
1. Click "Storage" in sidebar
2. Click "Get Started"
3. Choose "Start in test mode"
4. Click "Done"

### 2.5 Get Your Firebase Config
1. Click the gear icon ⚙️ → "Project settings"
2. Scroll down to "Your apps"
3. Click the web icon `</>`
4. Register app (name: "Abbotsford Carpool Web")
5. Copy the `firebaseConfig` object

### 2.6 Add Config to Your App
1. Open `src/services/firebase.js`
2. Replace the placeholder config with your copied config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY_HERE",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

---

## Step 3: Run the App (1 min)

```bash
npm start
```

The app will open at http://localhost:3000

---

## Step 4: Test Demo Mode (1 min)

1. Click "Try Demo Mode" button on login page
2. Explore all features without signing up!
3. Pre-loaded with sample data

---

## Step 5: Test Real Sign Up (Optional)

1. Click "Sign Up"
2. Fill in the form
3. Upload a profile photo (required)
4. Upload an ID document (required)
5. Check your email for verification link

---

## 🎉 You're Done!

Your Abbotsford City Carpool is now running!

### Next Steps:

1. **Customize Colors**: Edit `tailwind.config.js` to change green theme
2. **Add Favicon**: Replace `public/favicon.ico` with your own icon
3. **Deploy**: Follow README.md deployment instructions

---

## 🐛 Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Firebase errors
- Double-check your config in `src/services/firebase.js`
- Make sure Authentication, Firestore, and Storage are enabled
- Check Firebase Console for any rules that might be blocking access

### App won't start
```bash
npm install react-scripts --save
npm start
```

### Port 3000 already in use
```bash
# Kill the process on port 3000
lsof -ti:3000 | xargs kill -9
npm start
```

---

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review Firebase documentation: https://firebase.google.com/docs
- Contact: Alisha Merchant

---

**Happy Carpooling! 🚗💚**
