const express = require('express');
const router = express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'your-jwt-secret-change-in-production',
    { expiresIn: '7d' }
  );
};

// Register with local username/password
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, displayName } = req.body;

    console.log('Registration attempt:', { username, email, displayName, passwordLength: password?.length });

    // Validation
    if (!username || !email || !password || !displayName) {
      return res.status(400).json({ 
        error: 'Please provide username, email, password, and display name' 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        error: 'Password must be at least 6 characters long' 
      });
    }

    // Normalize email to lowercase (matching the schema)
    const normalizedEmail = email.toLowerCase().trim();
    const normalizedUsername = username.trim();

    // Check if user exists - use normalized values
    const existingUser = await User.findOne({ 
      $or: [
        { email: normalizedEmail }, 
        { username: normalizedUsername }
      ] 
    });

    if (existingUser) {
      // Provide more specific error message
      if (existingUser.email === normalizedEmail) {
        return res.status(400).json({ 
          error: 'User with this email already exists' 
        });
      }
      if (existingUser.username === normalizedUsername) {
        return res.status(400).json({ 
          error: 'User with this username already exists' 
        });
      }
      return res.status(400).json({ 
        error: 'User with this email or username already exists' 
      });
    }

    // Create user with normalized email
    const user = new User({
      username: normalizedUsername,
      email: normalizedEmail,
      password, // Will be hashed by pre-save hook
      displayName,
      authProvider: 'local'
    });

    console.log('User object created, attempting to save...');
    
    try {
      await user.save();
      console.log('User saved successfully:', user._id);
    } catch (saveError) {
      // Handle save errors specifically
      console.error('User save error details:', {
        name: saveError.name,
        message: saveError.message,
        code: saveError.code,
        errors: saveError.errors,
        stack: saveError.stack
      });
      throw saveError;
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        displayName: user.displayName,
        avatar: user.avatar,
        authProvider: user.authProvider
      }
    });
  } catch (error) {
    console.error('Registration error:', {
      name: error.name,
      message: error.message,
      code: error.code,
      keyPattern: error.keyPattern,
      errors: error.errors,
      stack: error.stack
    });
    
    // Provide more specific error messages
    if (error.code === 11000) {
      // Duplicate key error
      const field = Object.keys(error.keyPattern || {})[0] || 'field';
      return res.status(400).json({ 
        error: `${field} already exists` 
      });
    }
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors || {}).map(err => err.message);
      return res.status(400).json({ 
        error: messages.join(', ') || 'Validation error' 
      });
    }
    
    // Return detailed error in development
    const errorResponse = {
      error: 'Server error during registration'
    };
    
    if (process.env.NODE_ENV !== 'production') {
      errorResponse.details = error.message;
      errorResponse.stack = error.stack;
    }
    
    res.status(500).json(errorResponse);
  }
});

// Login with local username/password
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Please provide email and password' 
      });
    }

    // Normalize email to lowercase (matching the schema)
    const normalizedEmail = email.toLowerCase().trim();

    // Find user and include password for comparison
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check if user has a password (local auth)
    if (!user.password) {
      return res.status(401).json({ 
        error: 'This account uses Google login. Please use Google to sign in.' 
      });
    }

    // Compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user._id);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        displayName: user.displayName,
        avatar: user.avatar,
        authProvider: user.authProvider
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Google OAuth routes
router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
  passport.authenticate('google', { session: false }),
  (req, res) => {
    // Generate token for Google-authenticated user
    const token = generateToken(req.user._id);
    
    // Redirect to frontend with token
    const frontendUrl = process.env.CLIENT_URL || 'http://localhost:3000';
    res.redirect(`${frontendUrl}/auth/callback?token=${token}`);
  }
);

// Get current user (protected route)
router.get('/me', 
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      res.json({
        user: {
          id: req.user._id,
          username: req.user.username,
          email: req.user.email,
          displayName: req.user.displayName,
          avatar: req.user.avatar,
          authProvider: req.user.authProvider
        }
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error' });
    }
  }
);

module.exports = router;

