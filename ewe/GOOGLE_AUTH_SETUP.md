# Google OAuth 2.0 Setup Guide

## ✅ Yes, Google Auth is Fully Implemented!

Google OAuth 2.0 authentication is **completely implemented** in this application. Here's what's included:

### What's Implemented:
- ✅ Google OAuth 2.0 strategy in `config/passport.js`
- ✅ Google login routes in `routes/auth.js`
- ✅ Google login buttons on Login and Register pages
- ✅ Automatic user creation/linking for Google users
- ✅ JWT token generation after Google authentication

---

## 📝 How to Add Google OAuth Credentials

### Step 1: Get Google OAuth Credentials

1. **Go to Google Cloud Console:**
   - Visit: https://console.cloud.google.com/

2. **Create or Select a Project:**
   - Click on the project dropdown at the top
   - Click "New Project" or select an existing one
   - Give it a name (e.g., "Sports PWA")

3. **Enable Google+ API:**
   - Go to "APIs & Services" → "Library"
   - Search for "Google+ API" or "People API"
   - Click "Enable"

4. **Create OAuth 2.0 Credentials:**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - If prompted, configure the OAuth consent screen first:
     - User Type: External (or Internal if you have Google Workspace)
     - App name: "Sports PWA"
     - User support email: Your email
     - Developer contact: Your email
     - Click "Save and Continue"
     - Add scopes: `email`, `profile`
     - Add test users (if in testing mode)
     - Click "Save and Continue"

5. **Create OAuth Client ID:**
   - Application type: **Web application**
   - Name: "Sports PWA Web Client"
   - **Authorized JavaScript origins:**
     - `http://localhost:3000` (for development)
     - `http://localhost:3001` (if using port 3001)
     - Your production URL (e.g., `https://yourdomain.com`)
   - **Authorized redirect URIs:**
     - `http://localhost:5000/api/auth/google/callback` (for development)
     - `https://yourdomain.com/api/auth/google/callback` (for production)
   - Click "Create"

6. **Copy Your Credentials:**
   - You'll see a popup with:
     - **Client ID** (this is your `GOOGLE_CLIENT_ID`)
     - **Client Secret** (this is your `GOOGLE_CLIENT_SECRET`)
   - Copy both values

### Step 2: Add Credentials to .env File

1. **Open the `.env` file** in the root directory:
   ```
   c:\xampp\htdocs\final-lab-exam\.env
   ```

2. **Add your Google OAuth credentials:**
   ```env
   GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your-client-secret-here
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   ```

3. **Example:**
   ```env
   GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=GOCSPX-abcdefghijklmnopqrstuvwxyz
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   ```

### Step 3: Restart Backend Server

After adding credentials, restart your backend server:
```bash
# Stop the server (Ctrl+C)
# Then restart:
npm run dev
```

You should see:
```
✅ Google OAuth strategy configured
✅ Connected to MongoDB
🚀 Server running on port 5000
```

### Step 4: Test Google Login

1. Open your app: `http://localhost:3000` (or 3001)
2. Go to Login or Register page
3. Click "Continue with Google" button
4. You'll be redirected to Google login
5. After authentication, you'll be redirected back and logged in!

---

## 🔍 Where Google Auth is Used

### Backend Files:
- `config/passport.js` - Google OAuth strategy configuration
- `routes/auth.js` - Google OAuth routes (`/api/auth/google` and `/api/auth/google/callback`)

### Frontend Files:
- `client/src/pages/Login.jsx` - Google login button
- `client/src/pages/Register.jsx` - Google login button
- `client/src/context/AuthContext.jsx` - `googleLogin()` function

---

## ⚠️ Important Notes

1. **Development vs Production:**
   - For development: Use `http://localhost:5000/api/auth/google/callback`
   - For production: Update to your production URL

2. **OAuth Consent Screen:**
   - In testing mode, only added test users can login
   - For production, you need to verify your app with Google

3. **Security:**
   - Never commit `.env` file to Git
   - Keep your Client Secret secure
   - Use different credentials for development and production

---

## 🐛 Troubleshooting

**"OAuth2Strategy requires a clientID option"**
- Make sure `GOOGLE_CLIENT_ID` is set in `.env`
- Restart the backend server after adding credentials

**"Redirect URI mismatch"**
- Check that the redirect URI in Google Console matches exactly
- Must be: `http://localhost:5000/api/auth/google/callback`

**"Access blocked: This app's request is invalid"**
- Check OAuth consent screen is configured
- Add your email as a test user (if in testing mode)

**Google login button doesn't appear:**
- Check browser console for errors
- Verify backend is running
- Check that credentials are loaded (check backend terminal)

