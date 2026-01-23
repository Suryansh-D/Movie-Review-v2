# 🎬 Movie Review App - Mac Setup (3 Steps)

## 📦 Step 1: Extract ZIP
- Download and extract the ZIP file
- Move `movie-review-app-v2` folder to your **Desktop**

---

## 🚀 Step 2: Start Backend

Open **Terminal** and copy-paste these commands:

```bash
cd ~/Desktop/movie-review-app-v2/backend
npm install
npm start
```

✅ Wait for: **"MongoDB Atlas Connected Successfully"**

⚠️ **KEEP THIS TERMINAL OPEN!**

---

## 🌐 Step 3: Start Frontend

Open a **NEW Terminal window** (⌘ + N) and copy-paste:

```bash
cd ~/Desktop/movie-review-app-v2/mobile
npm install
npm start
```

When you see **"Press w"**, press the `w` key.

**Browser opens automatically!** 🎉

---

## 🎥 To Record Screen:

**Press:** ⌘ + Shift + 5

- Click "Record Entire Screen" or "Record Selected Portion"
- Click "Record"
- Use the app
- Click Stop button in menu bar when done

---

## ✅ What You'll See:

**Login Screen** → Register → Add Movies → Write Reviews → Top Rated

---

## 🔧 Quick Fix (if port 3000 busy):

```bash
lsof -ti:3000 | xargs kill -9
```

Then restart backend with `npm start`

---

**That's it! Enjoy! 🍿**
