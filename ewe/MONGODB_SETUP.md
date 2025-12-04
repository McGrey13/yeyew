# MongoDB Connection Guide

This guide will help you connect MongoDB to the Sports PWA application.

## Option 1: Local MongoDB Installation

### Windows

1. **Download MongoDB:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI package
   - Download and run the installer

2. **Install MongoDB:**
   - Run the downloaded `.msi` file
   - Choose "Complete" installation
   - Install MongoDB as a Windows Service (recommended)
   - Install MongoDB Compass (optional GUI tool)

3. **Verify Installation:**
   ```bash
   # Open Command Prompt or PowerShell
   mongod --version
   ```

4. **Start MongoDB:**
   - MongoDB should start automatically as a Windows Service
   - If not, open Services (services.msc) and start "MongoDB"

5. **Connection String:**
   ```
   mongodb://localhost:27017/sports-pwa
   ```

### macOS

1. **Install using Homebrew:**
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```

2. **Start MongoDB:**
   ```bash
   brew services start mongodb-community
   ```

3. **Connection String:**
   ```
   mongodb://localhost:27017/sports-pwa
   ```

### Linux (Ubuntu/Debian)

1. **Install MongoDB:**
   ```bash
   sudo apt-get update
   sudo apt-get install -y mongodb
   ```

2. **Start MongoDB:**
   ```bash
   sudo systemctl start mongodb
   sudo systemctl enable mongodb
   ```

3. **Connection String:**
   ```
   mongodb://localhost:27017/sports-pwa
   ```

## Option 2: MongoDB Atlas (Cloud - Recommended for Easy Setup)

### Step-by-Step Setup

1. **Create Account:**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up with email or Google account

2. **Create Free Cluster:**
   - Click "Build a Database"
   - Choose "FREE" (M0) tier
   - Select a cloud provider (AWS, Google Cloud, or Azure)
   - Choose a region closest to you
   - Name your cluster (e.g., "SportsPWA")
   - Click "Create"

3. **Create Database User:**
   - Go to "Database Access" in left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter username and password (save these!)
   - Set user privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access:**
   - Go to "Network Access" in left sidebar
   - Click "Add IP Address"
   - For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
   - For production: Add your server's IP address
   - Click "Confirm"

5. **Get Connection String:**
   - Go to "Database" in left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Select "Node.js" and version "4.1 or later"
   - Copy the connection string
   - It looks like:
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

6. **Update Connection String:**
   - Replace `<username>` with your database username
   - Replace `<password>` with your database password
   - Add database name at the end:
     ```
     mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/sports-pwa?retryWrites=true&w=majority
     ```

7. **Update .env File:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/sports-pwa?retryWrites=true&w=majority
   ```

## Testing the Connection

1. **Start the backend server:**
   ```bash
   npm run dev
   ```

2. **Look for success message:**
   ```
   ✅ Connected to MongoDB
   ```

3. **If connection fails:**
   - Check your `.env` file has correct `MONGODB_URI`
   - Verify MongoDB is running (local) or cluster is active (Atlas)
   - Check network access (for Atlas, verify IP whitelist)
   - Check username/password are correct

## Common Issues

### "MongoServerError: Authentication failed"
- **Solution:** Check username and password in connection string
- Make sure special characters in password are URL-encoded

### "MongoNetworkError: connect ECONNREFUSED"
- **Solution (Local):** Ensure MongoDB service is running
- **Solution (Atlas):** Check IP address is whitelisted in Network Access

### "MongoServerError: bad auth"
- **Solution:** Verify database user has correct permissions
- Recreate database user if needed

### Connection String Format Issues
- Make sure there are no extra spaces
- Encode special characters in password (use `encodeURIComponent()`)
- Ensure database name is included in the URI

## Using MongoDB Compass (GUI Tool)

1. **Download:** https://www.mongodb.com/products/compass

2. **Connect:**
   - Paste your connection string
   - Click "Connect"

3. **View Data:**
   - Navigate to `sports-pwa` database
   - View `users` and `tasks` collections

## Environment Variables

Make sure your `.env` file contains:

```env
# For Local MongoDB
MONGODB_URI=mongodb://localhost:27017/sports-pwa

# OR For MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sports-pwa?retryWrites=true&w=majority
```

## Next Steps

Once MongoDB is connected:
1. Start the backend server
2. Register a new user account
3. Create some tasks
4. Check MongoDB Compass to see the data

