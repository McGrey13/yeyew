const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const passport = require('passport');
const session = require('express-session');
const http = require('http');
const { Server } = require('socket.io');

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Make io available to routes
app.set('io', io);

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// MongoDB Connection with retry logic
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sports-pwa';

let isMongoConnected = false;

const connectMongoDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });
    isMongoConnected = true;
    console.log('✅ Connected to MongoDB');
    return true;
  } catch (error) {
    isMongoConnected = false;
    console.error('❌ MongoDB connection error:', error.message);
    console.error('⚠️  Server will start but API endpoints will not work until MongoDB is available');
    console.error('💡 To fix: Start MongoDB service or update MONGODB_URI in .env file');
    return false;
  }
};

// Try to connect to MongoDB (non-blocking)
connectMongoDB();

// Import and configure Passport strategies
require('./config/passport');

// Import routes
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

// Middleware to check MongoDB connection
const checkMongoConnection = (req, res, next) => {
  if (!isMongoConnected) {
    return res.status(503).json({ 
      error: 'Database unavailable. Please ensure MongoDB is running.',
      details: 'MongoDB connection is required for this operation'
    });
  }
  next();
};

// Routes with MongoDB check
app.use('/api/auth', checkMongoConnection, authRoutes);
app.use('/api/tasks', checkMongoConnection, taskRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: isMongoConnected ? 'OK' : 'DEGRADED',
    message: 'Sports PWA API is running',
    database: isMongoConnected ? 'connected' : 'disconnected'
  });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('✅ Client connected:', socket.id);

  // Join user-specific room
  socket.on('join-user-room', (userId) => {
    socket.join(`user-${userId}`);
    console.log(`User ${userId} joined their room`);
  });

  socket.on('disconnect', () => {
    console.log('❌ Client disconnected:', socket.id);
  });
});

// Retry MongoDB connection every 10 seconds if not connected
setInterval(async () => {
  if (!isMongoConnected) {
    console.log('🔄 Retrying MongoDB connection...');
    await connectMongoDB();
  }
}, 10000);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.io ready for real-time updates`);
  if (!isMongoConnected) {
    console.log(`⚠️  Waiting for MongoDB connection...`);
  }
});

