# Sports PWA - Full-Stack Real-Time Progressive Web Application

A complete full-stack Progressive Web Application for managing sports-related tasks with real-time updates, secure authentication, and offline support.

## Features

✅ **Authentication**
- Local username/password registration and login
- Google OAuth 2.0/OIDC authentication
- JWT-based secure authentication

✅ **Task Management (CRUD)**
- Create, Read, Update, Delete tasks
- Sports-themed categories (Training, Match, Equipment, Nutrition, Other)
- Priority levels and status tracking
- Due date management

✅ **Real-Time Functionality**
- Instant task updates across all connected clients
- WebSocket-based real-time synchronization
- No page refresh required

✅ **Progressive Web App (PWA)**
- Installable on mobile and desktop
- Offline support with cached content
- Service worker for background sync
- App-like experience

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **Socket.io** for real-time updates
- **Passport.js** for authentication
- **JWT** for token-based auth

### Frontend
- **React** 18 with Vite
- **React Router** for navigation
- **Socket.io Client** for real-time updates
- **Vite PWA Plugin** for PWA features
- **Workbox** for service worker

## Project Structure

```
final-lab-exam/
├── client/                 # React frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # React context (Auth)
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utility functions (Socket)
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   └── vite.config.js
├── models/                # MongoDB models
│   ├── User.js
│   └── Task.js
├── routes/                # API routes
│   ├── auth.js
│   └── tasks.js
├── config/                # Configuration
│   └── passport.js
├── server.js              # Express server
├── package.json
└── .env.example
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas account)
- npm or yarn

### Step 1: Install Backend Dependencies

```bash
npm install
```

### Step 2: Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

### Step 3: MongoDB Connection

#### Option A: Local MongoDB

1. **Install MongoDB locally:**
   - Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Install and start MongoDB service
   - Default connection: `mongodb://localhost:27017`

2. **Update `.env` file:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/sports-pwa
   ```

#### Option B: MongoDB Atlas (Cloud)

1. **Create MongoDB Atlas account:**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for a free account
   - Create a new cluster (free tier available)

2. **Get connection string:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Replace `<dbname>` with `sports-pwa` (or your preferred name)

3. **Update `.env` file:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sports-pwa?retryWrites=true&w=majority
   ```

### Step 4: Environment Configuration

1. **Copy `.env.example` to `.env`:**
   ```bash
   cp .env.example .env
   ```

2. **Update `.env` with your configuration:**
   ```env
   # Server
   PORT=5000
   CLIENT_URL=http://localhost:3000

   # MongoDB (use your connection string from Step 3)
   MONGODB_URI=mongodb://localhost:27017/sports-pwa
   # OR for Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sports-pwa

   # JWT Secret (generate a random string)
   JWT_SECRET=your-super-secret-jwt-key-change-in-production

   # Session Secret (generate a random string)
   SESSION_SECRET=your-super-secret-session-key-change-in-production

   # Google OAuth (Optional - for Google login)
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   ```

### Step 5: Google OAuth Setup (Optional)

If you want Google login functionality:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy Client ID and Client Secret to `.env`

### Step 6: Run the Application

**Terminal 1 - Backend:**
```bash
npm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Frontend will run on `http://localhost:3000`

## Usage

### Register/Login
1. Navigate to `http://localhost:3000`
2. Click "Register" to create an account with email/password
3. OR click "Continue with Google" for OAuth login

### Create Tasks
1. After logging in, go to "Tasks" page
2. Click "+ New Task"
3. Fill in task details (title, description, category, priority, status, due date)
4. Click "Create Task"

### Real-Time Updates
- Open the app in multiple browser tabs/windows
- Create, edit, or delete a task in one tab
- Watch it update instantly in other tabs without refreshing!

### Install as PWA
1. Open the app in Chrome/Edge
2. Click the install icon in the address bar
3. OR go to browser menu → "Install Sports PWA"
4. The app will be installed and can run offline

### Offline Mode
1. Install the PWA
2. Disconnect from internet
3. Previously loaded tasks will be available from cache
4. New tasks created offline will sync when connection is restored

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/google` - Initiate Google OAuth
- `GET /api/auth/me` - Get current user (protected)

### Tasks (Protected - requires JWT token)
- `GET /api/tasks` - Get all user's tasks
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Pages

1. **Home** (`/`) - Landing page with features
2. **Login** (`/login`) - User login page
3. **Register** (`/register`) - User registration page
4. **Tasks** (`/tasks`) - Task management (protected)
5. **Profile** (`/profile`) - User profile (protected)

## Real-Time Events

The app uses Socket.io for real-time updates:
- `task-created` - Emitted when a task is created
- `task-updated` - Emitted when a task is updated
- `task-deleted` - Emitted when a task is deleted

## Production Build

### Build Frontend
```bash
cd client
npm run build
```

### Run Production Server
```bash
# Set NODE_ENV=production
NODE_ENV=production node server.js
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running (local) or cluster is active (Atlas)
- Check connection string in `.env`
- Verify network access (for Atlas, check IP whitelist)

### Socket.io Connection Issues
- Ensure backend is running on port 5000
- Check CORS settings in `server.js`
- Verify `CLIENT_URL` in `.env` matches frontend URL

### PWA Not Installing
- Use HTTPS in production (required for PWA)
- For local development, use `localhost` (PWA works on localhost)
- Check browser console for service worker errors

## License

ISC

## Author

Created for Final Lab Exam - Full-Stack PWA with Real-Time Features

