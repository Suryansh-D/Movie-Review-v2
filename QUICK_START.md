# 🎬 QUICK START GUIDE - Run on Laptop Web Browser

## 🚀 3 Simple Steps

### **Step 1: Install Dependencies**

Open terminal and run:

```bash
# Go to backend folder
cd movie-review-app-v2/backend
npm install

# Go to mobile folder (in new terminal or after above completes)
cd movie-review-app-v2/mobile
npm install
```

### **Step 2: Start Backend Server**

```bash
cd movie-review-app-v2/backend
npm start
```

**Keep this terminal open!**

### **Step 3: Start Frontend & Open in Browser**

Open a **NEW terminal** and run:

```bash
cd movie-review-app-v2/mobile
npm start
```

When you see `Press w | open web`, **press the `w` key**.

**Browser opens automatically!** 🎉

---

## 🔧 Troubleshooting

### **Backend won't start - Port 3000 in use**

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
npm start
```

**Windows PowerShell:**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force
npm start
```

### **Frontend shows errors**

```bash
# Clear cache and restart
npx expo start --clear
# Then press 'w'
```

### **Browser doesn't open automatically**

Manually open: `http://localhost:19006`

---

## ✅ What You Should See

**Terminal 1 (Backend):**
```
✅ MongoDB Atlas Connected Successfully
🚀 Server running on http://localhost:3000
```

**Terminal 2 (Frontend):**
```
› Press w │ open web
```

**Browser:**
- Login screen with "Movie Review" title
- Register and Login buttons

---

## 🎯 Test the App

1. **Register** a new account
2. **Add a movie** (click the blue + button)
3. **Write a review** (tap movie → Write Review)
4. **View top rated** movies (trophy icon 🏆)
5. **Check your profile** (user icon 👤)

---

## 📝 Important Notes

- **Both terminals must stay open** while using the app
- **Backend must be running** before frontend
- **Same computer** - everything runs locally
- **No phone needed** - runs in web browser

---

**Need help?** Check README.md for detailed troubleshooting!
