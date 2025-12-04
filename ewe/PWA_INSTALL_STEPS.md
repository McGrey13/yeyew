# 🚀 PWA Installation - Step by Step

## ⚠️ IMPORTANT: You Must Use Production Preview, NOT Dev Server!

The service worker and manifest **ONLY work in production builds**, not in `npm run dev` mode.

---

## ✅ Step-by-Step Installation

### Step 1: Make Sure Preview Server is Running

1. **Open a terminal/PowerShell**
2. **Navigate to client folder:**
   ```bash
   cd c:\xampp\htdocs\final-lab-exam\client
   ```

3. **Start preview server:**
   ```bash
   npm run preview
   ```

4. **You should see:**
   ```
   ➜  Local:   http://localhost:4173/
   ➜  Network: use --host to expose
   ```

### Step 2: Open the Preview URL

1. **Copy the URL** shown (usually `http://localhost:4173`)
2. **Open it in Chrome or Edge** (NOT the dev server URL `localhost:3001`)
3. **Important:** Use `http://localhost:4173` NOT `http://localhost:3001`

### Step 3: Check Service Worker

1. **Press F12** to open DevTools
2. **Go to Application tab**
3. **Click "Service Workers"** in left sidebar
4. **You should see:**
   - Service worker registered
   - Status: "activated and is running"
   - Source: `sw.js`

### Step 4: Check Manifest

1. **Still in DevTools → Application tab**
2. **Click "Manifest"** in left sidebar
3. **You should see:**
   - Name: Sports PWA
   - Short name: Sports
   - Icons: 192x192, 512x512
   - Display: standalone

### Step 5: Install the PWA

#### Method 1: Browser Menu (Easiest)
1. **Click the three dots (⋮)** in top-right corner
2. **Look for "Install Sports PWA"** or **"Install app"**
3. **Click it** and confirm

#### Method 2: Address Bar Icon
1. **Look for install icon** in address bar (next to URL)
2. **It might be a + icon** or **download icon**
3. **Click it** to install

#### Method 3: DevTools
1. **F12 → Application tab → Manifest**
2. **Click "Add to Home Screen"** button (if available)

---

## 🔍 Troubleshooting

### "No manifest detected" in DevTools

**Problem:** You're using the dev server (`localhost:3001`) instead of preview server.

**Solution:**
1. Stop using `localhost:3001`
2. Use `http://localhost:4173` (or the port shown by `npm run preview`)
3. The preview server serves the production build with manifest

### Service Worker Not Showing

**Problem:** Service worker only works in production build.

**Solution:**
1. Make sure you built the app: `npm run build`
2. Make sure preview server is running: `npm run preview`
3. Use the preview URL, not dev server URL

### Install Option Not Appearing

**Try these:**
1. **Clear browser cache:** Ctrl+Shift+Delete → Clear cached images
2. **Hard refresh:** Ctrl+Shift+R
3. **Check if already installed:** Look in your installed apps
4. **Try different browser:** Chrome or Edge work best

---

## 📋 Quick Checklist

Before trying to install:

- [ ] App is built (`npm run build` completed successfully)
- [ ] Preview server is running (`npm run preview`)
- [ ] Using preview URL (`http://localhost:4173` NOT `localhost:3001`)
- [ ] Using Chrome or Edge browser
- [ ] Service worker shows in DevTools → Application → Service Workers
- [ ] Manifest shows in DevTools → Application → Manifest

---

## 🎯 For Your Presentation

### Best Approach:

1. **Before presentation:**
   ```bash
   cd client
   npm run build
   npm run preview
   ```

2. **During presentation:**
   - Open `http://localhost:4173` (preview URL)
   - Show DevTools → Service Workers (it's registered!)
   - Show DevTools → Manifest (it's valid!)
   - Install via browser menu
   - Show it opens in standalone window

3. **If install doesn't work:**
   - Show the service worker is registered
   - Show the manifest is valid
   - Explain it's installable (browser might need specific conditions)
   - Use DevTools → Application → Manifest → "Add to Home Screen"

---

## 🚀 Quick Commands Reference

```bash
# Build for production
cd client
npm run build

# Start preview server
npm run preview

# Then open http://localhost:4173 in browser
```

---

## ✅ What You Should See

### In Browser:
- URL: `http://localhost:4173` (NOT 3001)
- App works normally
- Install option in browser menu

### In DevTools → Application → Service Workers:
```
Service workers
└── localhost:4173
    ├── sw.js
    ├── Status: activated and is running
    └── Update on reload: [checkbox]
```

### In DevTools → Application → Manifest:
```
Manifest
├── Name: Sports PWA
├── Short name: Sports
├── Start URL: /
├── Display: standalone
└── Icons: ✓ 192x192, ✓ 512x512
```

---

**Remember: Use the PREVIEW URL (`localhost:4173`), NOT the dev server URL (`localhost:3001`)!**

