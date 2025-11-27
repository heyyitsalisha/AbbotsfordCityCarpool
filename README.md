# Abbotsford City Carpool

A community-driven carpooling platform connecting Abbotsford residents, students, and workers to share rides, reduce emissions, and build friendships.

**Created by Alisha Merchant**  
*A City Studio Abbotsford × UFV Initiative*

---

## 🌟 Features

- **Verified Users**: Government ID and student ID verification for safety
- **Smart Matching**: Algorithm matches drivers and passengers based on routes, time, and preferences
- **Real-time Chat**: Connect with your carpool matches instantly
- **Thank You Gifts**: Show appreciation to drivers with small gifts ($1-$50)
- **Demo Mode**: Try the platform without creating an account
- **UFV Integration**: Special verification for UFV students
- **Mobile Responsive**: Works seamlessly on all devices

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account (free tier works!)

### Installation

1. **Clone the repository**
   ```bash
   cd abbotsford-carpool
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project: "Abbotsford-Carpool"
   - Enable **Authentication** (Email/Password method)
   - Enable **Firestore Database** (Start in test mode for development)
   - Enable **Storage** (Start in test mode for development)

4. **Configure Firebase**
   - Go to Project Settings → Your Apps → Web App
   - Copy your Firebase configuration
   - Open `src/services/firebase.js`
   - Replace the config values with your own:
   
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`
   - Click "Try Demo Mode" to explore without signing up!

---

## 🎭 Demo Mode

The app includes a **Demo Mode** that allows anyone to explore all features without creating an account:

- Click "Try Demo Mode" on the login page
- Pre-loaded with sample matches, messages, and rides
- Perfect for presentations and showcasing the platform
- No email verification required

---

## 📱 Deployment

### Deploy to GitHub Pages (FREE!)

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add to your package.json:
   ```json
   "homepage": "https://YOUR-USERNAME.github.io/abbotsford-carpool",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**
   - Go to your repository Settings → Pages
   - Source: Deploy from branch `gh-pages`
   - Your site will be live at `https://YOUR-USERNAME.github.io/abbotsford-carpool`

### Alternative: Deploy to Netlify

1. Build your app: `npm run build`
2. Go to [Netlify](https://www.netlify.com/)
3. Drag and drop the `build` folder
4. Done! Your site is live.

---

## 🏗️ Project Structure

```
abbotsford-carpool/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── images/           # Gift icons, logos, etc.
├── src/
│   ├── components/       # Reusable components
│   │   ├── Navbar.js
│   │   └── ProtectedRoute.js
│   ├── contexts/         # React contexts
│   │   └── AuthContext.js
│   ├── pages/           # Page components
│   │   ├── Landing.js
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   ├── Dashboard.js
│   │   ├── About.js
│   │   ├── OfferRide.js
│   │   ├── RequestRide.js
│   │   ├── Matches.js
│   │   ├── Messages.js
│   │   └── Profile.js
│   ├── services/        # External services
│   │   └── firebase.js
│   ├── utils/          # Utility functions
│   │   └── matchingAlgorithm.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

---

## 🧠 How the Matching Algorithm Works

The matching algorithm considers:

1. **Route Compatibility (50 points)**
   - Exact match: Same start and end locations
   - Partial match: Shared portion of route or pickup/dropoff along the way

2. **Time Compatibility (30 points)**
   - Must be same date
   - Closer times = higher score
   - Flexibility option allows ±30 minute window

3. **Capacity (10 points)**
   - Ensures driver has enough seats for passengers

4. **User Preferences (10 points)**
   - Verified users, UFV students, etc.

**Minimum 50% compatibility required for a match.**

---

## 🎓 UN Sustainable Development Goals

This project aligns with:

- **SDG 11**: Sustainable Cities and Communities
- **SDG 13**: Climate Action
- **SDG 10**: Reduced Inequalities
- **SDG 17**: Partnerships for the Goals

---

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Cloud Firestore
- **Storage**: Firebase Storage
- **Maps**: Leaflet / React Leaflet (optional enhancement)

---

## 🔐 Security Features

- Government ID verification for all users
- Student ID verification for UFV students
- Profile photos required
- User ratings and reviews
- Verified badges

---

## 💡 Future Enhancements

- Real-time GPS tracking during rides
- In-app payment processing
- Push notifications
- Background checks integration
- Integration with BC Transit for hybrid commutes
- Carbon footprint calculator
- Ride history and analytics

---

## 🤝 Contributing

This project was created for the City Studio Abbotsford competition. For questions or collaboration opportunities, please contact:

**Alisha Merchant**  
Email: contact@abbycitycarpool.com

---

## 📄 License

This project is open source and available for educational and non-commercial use.

---

## 🙏 Acknowledgments

- **City Studio Abbotsford** for organizing the innovation challenge
- **UFV (University of the Fraser Valley)** for partnership and support
- **City of Abbotsford** for commitment to sustainable transportation
- The amazing Abbotsford community for inspiration

---

## 🎯 Competition Information

**Created for**: City Studio Abbotsford Innovation Challenge  
**Theme**: Sustainable Urban Mobility & Community Connection  
**Date**: November 2024

---

**Made with ❤️ in Abbotsford, BC**
