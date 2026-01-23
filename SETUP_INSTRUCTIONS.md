# 🎬 Movie Review App - COMPLETE SETUP INSTRUCTIONS

## 📦 What's Inside This ZIP?

```
movie-review-app-v2/
├── backend/              # API server (Node.js + Express + MongoDB)
├── mobile/               # React Native app (runs in browser)
├── QUICK_START.md        # Quick reference guide
├── README.md             # Full documentation
├── START_BACKEND_WINDOWS.bat   # Windows: Double-click to start backend
├── START_FRONTEND_WINDOWS.bat  # Windows: Double-click to start frontend
├── START_BACKEND_MAC.sh        # Mac: Double-click to start backend
└── START_FRONTEND_MAC.sh       # Mac: Double-click to start frontend
```

---

## 🚀 METHOD 1: EASIEST WAY (Double-Click)

### **For Windows Users:**

1. **Extract the ZIP** to your Desktop
2. **Double-click:** `START_BACKEND_WINDOWS.bat`
   - A black window opens
   - Wait for "MongoDB Connected" message
   - **Keep this window open!**
3. **Double-click:** `START_FRONTEND_WINDOWS.bat` 
   - Another window opens
   - Wait for "Press w" message
   - **Press the `w` key**
   - Browser opens automatically! 🎉

### **For Mac Users:**

1. **Extract the ZIP** to your Desktop
2. **Right-click** → Open: `START_BACKEND_MAC.sh`
   - Terminal opens
   - Wait for "MongoDB Connected" message
   - **Keep this terminal open!**
3. **Right-click** → Open: `START_FRONTEND_MAC.sh`
   - Another terminal opens
   - Wait for "Press w" message
   - **Press the `w` key**
   - Browser opens automatically! 🎉

---

## 🚀 METHOD 2: COMMAND LINE (Manual)

### **Step 1: Open Terminal/Command Prompt**

**Windows:** 
- Press `Win + R`, type `cmd`, press Enter

**Mac:** 
- Press `Cmd + Space`, type `Terminal`, press Enter

### **Step 2: Navigate to Backend**

```bash
# Change this path to where you extracted the ZIP
cd Desktop/movie-review-app-v2/backend
```

### **Step 3: Install Backend Dependencies**

```bash
npm install
```

**Wait for it to complete** (2-3 minutes first time)

### **Step 4: Start Backend Server**

```bash
npm start
```

**✅ You should see:**
```
✅ MongoDB Atlas Connected Successfully
🚀 Server running on http://localhost:3000
📱 Mobile API: http://10.51.9.28:3000/api
```

**⚠️ KEEP THIS TERMINAL OPEN!**

### **Step 5: Open NEW Terminal**

Open a completely NEW terminal window (don't close the backend one!)

### **Step 6: Navigate to Frontend**

```bash
cd Desktop/movie-review-app-v2/mobile
```

### **Step 7: Install Frontend Dependencies**

```bash
npm install
```

**Wait for it to complete** (3-5 minutes first time)

### **Step 8: Start Frontend**

```bash
npm start
```

### **Step 9: Open in Browser**

When you see:
```
› Press w │ open web
```

**Press the `w` key on your keyboard**

Your default browser will open to: `http://localhost:19006`

**🎉 SUCCESS! The app is now running!**

---

## 🎯 What You Should See

### **Backend Terminal:**
```
movie-review-backend@1.0.0 start
> node server.js

✅ MongoDB Atlas Connected Successfully
🚀 Server running on http://localhost:3000
📱 Mobile API: http://10.51.9.28:3000/api
```

### **Frontend Terminal:**
```
› Metro waiting on exp://192.168.1.5:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)

› Press a │ open Android
› Press i │ open iOS simulator
› Press w │ open web

› Press j │ open debugger
› Press r │ reload app
› Press m │ toggle menu
```

### **Browser:**
```
🎬 Movie Review
Welcome back!

[Email input box]
[Password input box]
[Login button]
[Don't have an account? Register]
```

---

## 📱 Using the App

### **1. Create Account**
- Click "Don't have an account? Register"
- Enter username, email, password
- Click "Register"
- You're automatically logged in!

### **2. Browse Movies**
- See list of all movies
- Pull down to refresh
- Tap any movie to see details

### **3. Add a Movie**
- Click the blue **+** button (bottom right)
- Fill in movie details:
  - Title (required)
  - Year (required)
  - Genre (required)
  - Director (required)
  - Synopsis (required)
  - Cast (optional, comma-separated)
  - Poster URL (optional)
- Click "Add Movie"

### **4. Write a Review**
- Tap any movie card
- Click "Write a Review"
- Enter rating (1-10)
- Add your comment
- Click "Submit"
- Movie's average rating updates automatically!

### **5. View Top Rated**
- Click the 🏆 trophy icon (top right)
- See best-rated movies ranked
- Tap to view details

### **6. Profile & Logout**
- Click the 👤 user icon (top right)
- View your account info
- Click "Logout" to sign out

---

## 🔧 Troubleshooting

### **Problem: Backend won't start - "EADDRINUSE: Port 3000 in use"**

**Solution:**

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

**Windows PowerShell (Run as Administrator):**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force
```

**Windows Command Prompt:**
```cmd
netstat -ano | findstr :3000
taskkill /PID <NUMBER> /F
```

Then restart: `npm start`

---

### **Problem: Frontend shows "ENOENT: no such file"**

**Solution:**
```bash
cd mobile
npm install
npm start
```

---

### **Problem: "Cannot find module" error**

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm start
```

**Windows:**
```cmd
rmdir /s node_modules
npm install
npm start
```

---

### **Problem: Browser doesn't open automatically**

**Solution:**
Manually open your browser and go to:
```
http://localhost:19006
```

---

### **Problem: "Network request failed" in app**

**Solution:**
1. Make sure backend is running (check Terminal 1)
2. Backend should show "MongoDB Atlas Connected"
3. If not, restart backend:
   ```bash
   cd backend
   npm start
   ```

---

### **Problem: MongoDB connection error**

**Solution:**
1. Check your internet connection
2. MongoDB Atlas credentials are pre-configured
3. If still failing, the Atlas cluster might be paused
4. Contact me for new credentials

---

### **Problem: Expo won't start / stuck loading**

**Solution:**
```bash
# Clear Expo cache
cd mobile
npx expo start --clear
# Then press 'w'
```

---

## ⚠️ IMPORTANT REMINDERS

1. **Both terminals MUST stay open** while using the app
2. **Start backend FIRST**, then frontend
3. **Don't close the terminal windows** until you're done
4. **Run on same computer** - everything is local
5. **Internet required** - for MongoDB Atlas connection

---

## 🎓 Technical Details

### **Backend (Port 3000)**
- Framework: Express.js
- Database: MongoDB Atlas (cloud)
- Authentication: JWT tokens
- Password: Bcrypt encryption

### **Frontend (Port 19006)**
- Framework: React Native (Expo)
- Navigation: React Navigation
- API: Axios
- Storage: AsyncStorage

### **Features**
✅ User authentication (register/login)
✅ Add/edit movies
✅ Write reviews (1-10 rating)
✅ Automatic rating calculations
✅ Top rated movies ranking
✅ User profile management
✅ Pull-to-refresh lists
✅ Modern responsive UI

---

## 📂 File Structure

```
movie-review-app-v2/
│
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── User.js            # User model (auth)
│   │   ├── Movie.js           # Movie model
│   │   └── Review.js          # Review model
│   ├── routes/
│   │   ├── auth.js            # Register/login
│   │   ├── movies.js          # Movie CRUD
│   │   └── reviews.js         # Review CRUD
│   ├── middleware/
│   │   └── auth.js            # JWT verification
│   ├── .env                   # PRE-CONFIGURED
│   ├── server.js              # Express server
│   └── package.json
│
└── mobile/
    ├── assets/
    │   ├── icon.png           # App icon
    │   ├── splash.png         # Splash screen
    │   ├── adaptive-icon.png  # Android icon
    │   └── favicon.png        # Web favicon
    ├── screens/
    │   ├── LoginScreen.js
    │   ├── RegisterScreen.js
    │   ├── BrowseScreen.js
    │   ├── AddMovieScreen.js
    │   ├── MovieDetailsScreen.js
    │   ├── TopMoviesScreen.js
    │   └── ProfileScreen.js
    ├── services/
    │   └── api.js             # PRE-CONFIGURED API
    ├── App.js                 # Navigation
    ├── app.json               # Expo config
    └── package.json
```

---

## 🆘 Still Need Help?

**Common Issues:**
- Port conflicts → Use port kill commands
- Module errors → Delete node_modules, reinstall
- Network errors → Check backend is running
- Slow loading → Clear Expo cache

**Everything is pre-configured!** Just follow the steps and it will work! 🎬

---

**Made with ❤️ for easy movie reviewing!**

**Enjoy your Movie Review App! 🍿🎥**
