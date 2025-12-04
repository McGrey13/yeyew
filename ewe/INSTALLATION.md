# Quick Installation Guide

## Prerequisites
- Node.js (v16+) installed
- MongoDB (local or Atlas account)
- npm or yarn

## Installation Steps

### 1. Install Backend Dependencies
```bash
npm install
```

### 2. Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

### 3. Setup MongoDB

**Option A: Local MongoDB**
- Install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service
- Use connection: `mongodb://localhost:27017/sports-pwa`

**Option B: MongoDB Atlas (Cloud)**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create free cluster
- Get connection string
- See `MONGODB_SETUP.md` for detailed instructions

### 4. Configure Environment

Create `.env` file in root directory:
```env
PORT=5000
CLIENT_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/sports-pwa
JWT_SECRET=your-secret-key-here
SESSION_SECRET=your-session-secret-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```

### 5. Run Application

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 6. Access Application
- Open browser: http://localhost:3000
- Register/Login to start using

## Google OAuth Setup (Optional)

1. Go to https://console.cloud.google.com/
2. Create project → Enable Google+ API
3. Create OAuth 2.0 credentials
4. Add redirect URI: `http://localhost:5000/api/auth/google/callback`
5. Copy Client ID and Secret to `.env`

## Troubleshooting

**MongoDB Connection Failed:**
- Check MongoDB is running (local) or cluster is active (Atlas)
- Verify connection string in `.env`
- See `MONGODB_SETUP.md` for detailed help

**Port Already in Use:**
- Change PORT in `.env` (backend)
- Change port in `client/vite.config.js` (frontend)

**Module Not Found:**
- Run `npm install` in both root and `client/` directories

