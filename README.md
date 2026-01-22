# 🎬 Movie Review App - Complete Setup Guide

## ✅ Pre-Configured Settings

**Everything is already configured for you:**
- ✅ MongoDB Atlas connection
- ✅ Your computer IP: 10.51.9.28
- ✅ Backend port: 3000
- ✅ JWT Secret
- ✅ Mobile API URL
- ✅ All asset files included

**No .env file editing needed!**

---

## 📋 Prerequisites

Before starting, make sure you have:
- Node.js (v14 or higher) installed
- npm installed

---

## 🖥️ QUICK START - RUN ON LAPTOP WEB BROWSER

### **Step 1: Extract the ZIP**
```bash
# Extract the ZIP file to your Desktop or any folder
# You should see: movie-review-app-v2/
```

### **Step 2: Open Terminal/Command Prompt**

**On Mac:**
- Open Terminal (Cmd + Space, type "Terminal")

**On Windows:**
- Open Command Prompt or PowerShell
- Or use Git Bash

### **Step 3: Start Backend Server**

```bash
# Navigate to the backend folder
cd Desktop/movie-review-app-v2/backend

# Install dependencies (first time only)
npm install

# Start the backend server
npm start
```

**You should see:**
```
✅ MongoDB Atlas Connected Successfully
🚀 Server running on http://localhost:3000
📱 Mobile API: http://10.51.9.28:3000/api
```

**✅ KEEP THIS TERMINAL OPEN!** Don't close it.

### **Step 4: Start Frontend (New Terminal)**

**Open a NEW terminal window** (keep backend running):

```bash
# Navigate to mobile folder
cd Desktop/movie-review-app-v2/mobile

# Install dependencies (first time only)
npm install

# Start Expo
npm start
```

### **Step 5: Open in Web Browser**

When Expo starts, you'll see:
```
› Press w │ open web
```

**Press the `w` key** in the terminal.

Your browser will automatically open at:
```
http://localhost:19006
```

**🎉 DONE! The app is now running in your browser!**

---

## 🎯 Complete Step-by-Step Example

```bash
# TERMINAL 1 (Backend)
cd Desktop/movie-review-app-v2/backend
npm install
npm start
# ✅ Leave this running

# TERMINAL 2 (Frontend)
cd Desktop/movie-review-app-v2/mobile  
npm install
npm start
# When you see "Press w", press: w
# Browser opens automatically!
```

---

## 🚀 Quick Start (VS Code)

### Step 1: Install Backend Dependencies

1. Open this project in VS Code
2. Open Terminal (View → Terminal or Ctrl+`)
3. Navigate to backend:
   ```bash
   cd backend
   ```
4. Install dependencies:
   ```bash
   npm install
   ```

### Step 2: Start Backend Server

**Option A: Direct Start (if port 3000 is free)**
```bash
npm start
```

**Option B: Kill Port First (if you see EADDRINUSE error)**
```bash
# On Mac/Linux:
bash kill-port-3000.sh
npm start

# On Windows (Git Bash):
bash kill-port-3000.sh
npm start

# On Windows (PowerShell):
netstat -ano | findstr :3000
# Note the PID, then:
taskkill /PID <PID> /F
npm start
```

You should see:
```
✅ MongoDB Atlas Connected Successfully
🚀 Server running on http://localhost:3000
📱 Mobile API: http://10.51.9.28:3000/api
```

### Step 3: Install Mobile Dependencies

**Open a NEW terminal** (keep backend running):
1. Click the + button in VS Code terminal
2. Navigate to mobile:
   ```bash
   cd mobile
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Step 4: Start Mobile App

```bash
npm start
```

### Step 5: Run on Your Phone

1. Open **Expo Go** app on your phone
2. **Make sure your phone is on the same WiFi as your computer**
3. Scan the QR code shown in the terminal
4. App will load on your phone

---

## 🎯 Testing the App

### Create Your First Account
1. Open app → Click "Register"
2. Enter username, email, password
3. Click "Register"
4. You'll be logged in automatically

### Add a Movie
1. Click the blue + button on Browse screen
2. Fill in movie details:
   - Title (required)
   - Year (required)
   - Genre (required)
   - Director (required)
   - Synopsis (required)
   - Cast (optional, comma-separated)
   - Poster URL (optional)
3. Click "Add Movie"

### Write a Review
1. Tap any movie card
2. Click "Write a Review"
3. Enter rating (1-10) and comment
4. Click "Submit"
5. Movie's average rating updates automatically!

### View Top Rated
1. Go to Browse screen
2. Navigate to "Top Movies" (via menu/navigation)
3. See ranked list of best-rated movies

### Manage Profile
1. Go to Profile screen
2. View your account info
3. Logout when done

---

## 🔧 Troubleshooting

### Backend Issues

**Error: Port 3000 in use**
```bash
# Solution 1: Kill the port
bash kill-port-3000.sh
npm start

# Solution 2: Use different port
# Edit backend/.env and change PORT=3000 to PORT=5000
# Then also update mobile/services/api.js API_URL
```

**Error: MongoDB connection failed**
```
Check:
1. Internet connection active?
2. MongoDB Atlas credentials correct?
3. MongoDB Atlas cluster running?
```

**Error: Cannot find module**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Mobile Issues

**Error: Network request failed**
```
1. Is backend running? (Check terminal)
2. Are phone and computer on same WiFi?
3. Try restarting backend server
4. Check if IP address 10.51.9.28 is correct:
   - Mac/Linux: ifconfig | grep "inet "
   - Windows: ipconfig
   - Update mobile/services/api.js if IP changed
```

**Error: Expo Go not connecting**
```
1. Make sure Expo Go is updated
2. Try "Run on iOS/Android simulator" instead
3. Check firewall settings (port 3000 must be open)
```

**App loads but shows errors**
```bash
# Clear Expo cache and restart
cd mobile
npx expo start -c
```

---

## 📱 Features

### Authentication
- ✅ User registration with validation
- ✅ Secure login with JWT tokens
- ✅ Password encryption with bcrypt
- ✅ Auto-login after registration
- ✅ Session management

### Movies
- ✅ Browse all movies
- ✅ Add new movies
- ✅ View movie details
- ✅ Top rated movies (min 1 review)
- ✅ Auto-calculating average ratings
- ✅ Pull-to-refresh lists

### Reviews
- ✅ Write reviews (1-10 rating + comment)
- ✅ One review per user per movie
- ✅ View all reviews for a movie
- ✅ Delete your own reviews
- ✅ Automatic rating recalculation

### UI/UX
- ✅ Clean, modern design
- ✅ Smooth navigation
- ✅ Loading states
- ✅ Error handling with alerts
- ✅ Empty state messages
- ✅ Floating action button (FAB)

---

## 🗂️ Project Structure

```
movie-review-app-v2/
│
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── User.js            # User model
│   │   ├── Movie.js           # Movie model
│   │   └── Review.js          # Review model
│   ├── routes/
│   │   ├── auth.js            # Auth routes
│   │   ├── movies.js          # Movie routes
│   │   └── reviews.js         # Review routes
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── .env                   # Pre-configured environment
│   ├── server.js              # Express server
│   ├── package.json
│   └── kill-port-3000.sh      # Port cleanup script
│
└── mobile/
    ├── screens/
    │   ├── LoginScreen.js
    │   ├── RegisterScreen.js
    │   ├── BrowseScreen.js
    │   ├── AddMovieScreen.js
    │   ├── MovieDetailsScreen.js
    │   ├── TopMoviesScreen.js
    │   └── ProfileScreen.js
    ├── services/
    │   └── api.js              # Pre-configured API calls
    ├── App.js                  # Navigation setup
    ├── app.json
    └── package.json
```

---

## 📍 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get single movie
- `GET /api/movies/top-rated` - Get top rated movies
- `POST /api/movies` - Create movie (protected)
- `PUT /api/movies/:id` - Update movie (protected)
- `DELETE /api/movies/:id` - Delete movie (protected)

### Reviews
- `GET /api/reviews/movie/:movieId` - Get all reviews for movie
- `GET /api/reviews/movie/:movieId/my-review` - Get user's review (protected)
- `POST /api/reviews` - Create review (protected)
- `PUT /api/reviews/:id` - Update review (protected)
- `DELETE /api/reviews/:id` - Delete review (protected)

---

## 🎓 Tips

1. **Keep backend running** while testing mobile app
2. **Same WiFi** required for phone to connect
3. **Pull down to refresh** movie lists
4. **Check terminal** for error messages
5. **Use Postman/Thunder Client** to test API directly

---

## ✅ What's Already Done

- ✅ Backend API fully functional
- ✅ MongoDB Atlas connected
- ✅ All routes tested and working
- ✅ Mobile UI complete
- ✅ Navigation configured
- ✅ Authentication flow working
- ✅ Review system with auto-ratings
- ✅ Error handling everywhere
- ✅ No configuration needed!

---

## 🆘 Need Help?

Common issues:
1. Port conflicts → Use kill-port script
2. Network errors → Check WiFi and IP address
3. Dependencies → Delete node_modules and npm install
4. Can't connect → Restart both backend and mobile

---

**Happy Movie Reviewing! 🎬🍿**
