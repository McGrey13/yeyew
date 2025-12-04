# Google OAuth Configuration Verification

## ✅ Your Current Configuration

Based on your Google Cloud Console setup:

### Authorised JavaScript origins:
- `http://localhost:3001` ✅

### Authorised redirect URIs:
- `http://localhost:5000/api/auth/google/callback` ✅

---

## ✅ This Configuration is CORRECT!

Your setup is correct! Here's why:

### 1. **Authorised JavaScript origins: `http://localhost:3001`**
- ✅ This is where your frontend is running
- ✅ This allows the frontend to initiate Google OAuth requests
- ✅ Matches your actual frontend port

### 2. **Authorised redirect URIs: `http://localhost:5000/api/auth/google/callback`**
- ✅ This is your backend callback endpoint
- ✅ Google redirects here after authentication
- ✅ Your backend then redirects to the frontend with the token
- ✅ Matches your backend port (5000)

---

## 📝 Optional: Add Port 3000 (If Needed)

If your frontend sometimes runs on port 3000, you can add it too:

**Authorised JavaScript origins:**
- `http://localhost:3001` (you have this)
- `http://localhost:3000` (optional - add if needed)

**Note:** You only need the ports that you actually use. If you always use 3001, you're good!

---

## 🔍 How It Works

1. **User clicks "Continue with Google"** on frontend (port 3001)
2. **Frontend redirects to:** `http://localhost:5000/api/auth/google`
3. **Backend redirects to Google** for authentication
4. **Google redirects back to:** `http://localhost:5000/api/auth/google/callback` ✅
5. **Backend processes auth** and redirects to frontend with token
6. **Frontend receives token** and user is logged in

---

## ✅ Verification Checklist

Make sure you have:

- [x] **Client ID** added to `.env` file as `GOOGLE_CLIENT_ID`
- [x] **Client Secret** added to `.env` file as `GOOGLE_CLIENT_SECRET`
- [x] **Redirect URI** matches exactly: `http://localhost:5000/api/auth/google/callback`
- [x] **JavaScript origin** matches your frontend: `http://localhost:3001`
- [x] **Backend server** is running on port 5000
- [x] **Frontend server** is running on port 3001 (or 3000)

---

## 🧪 Test Google Login

1. **Make sure backend is running:**
   ```bash
   npm run dev
   ```
   Should show: `✅ Google OAuth strategy configured`

2. **Make sure frontend is running:**
   ```bash
   cd client
   npm run dev
   ```

3. **Test the flow:**
   - Go to `http://localhost:3001` (or 3000)
   - Click "Login" or "Register"
   - Click "Continue with Google"
   - You should be redirected to Google login
   - After login, you'll be redirected back and logged in!

---

## ⚠️ Common Issues

### "Redirect URI mismatch"
- **Fix:** Make sure the redirect URI in Google Console matches EXACTLY:
  - `http://localhost:5000/api/auth/google/callback`
  - No trailing slash
  - Exact case
  - Include `http://` (not `https://` for localhost)

### "Invalid client"
- **Fix:** Check that Client ID and Secret are correct in `.env` file
- **Fix:** Restart backend server after adding credentials

### "Access blocked"
- **Fix:** Make sure OAuth consent screen is configured
- **Fix:** Add your email as a test user (if in testing mode)

---

## 🎯 Your Configuration is Ready!

Your Google OAuth setup is correct! Just make sure:

1. ✅ Client ID and Secret are in `.env` file
2. ✅ Backend server is restarted (to load credentials)
3. ✅ Both servers are running
4. ✅ Test the Google login button

You're all set! 🚀

