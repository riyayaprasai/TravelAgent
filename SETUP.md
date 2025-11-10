# Quick Setup Guide

## 🚀 Getting Started

### Step 1: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### Step 2: Configure Environment

The MongoDB connection is already configured in `server/index.js`. The connection string is:
```
mongodb+srv://reeyapasai:Laptop123@cluster0.te72mtg.mongodb.net/?appName=Cluster0
```

### Step 3: Start the Backend Server

```bash
cd server
npm start
```

The backend will run on `http://localhost:5000`

### Step 4: Start the Frontend (in a new terminal)

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## ✅ What's Included

✅ Complete MongoDB integration  
✅ User authentication (signup/login)  
✅ Trip generation and booking system  
✅ Admin dashboard with real-time stats  
✅ Beautiful, modern UI/UX  
✅ Toast notifications  
✅ Responsive design  
✅ Protected routes  

## 🎯 Features Working

- ✅ User registration and login
- ✅ Trip generation with AI
- ✅ Booking management
- ✅ Admin dashboard with statistics
- ✅ User management
- ✅ Trip management
- ✅ Booking management

## 📝 First Steps After Starting

1. Open `http://localhost:3000`
2. Click "Sign Up" to create an account
3. Login with your credentials
4. Go to "Plan Trip" to generate a trip
5. Access the admin dashboard at `/admin`

## 🔧 Troubleshooting

If you encounter issues:

1. **Backend not starting**: Make sure MongoDB connection is correct
2. **Frontend not loading**: Check if backend is running on port 5000
3. **CORS errors**: Backend is configured to allow CORS from frontend
4. **Port conflicts**: Change ports in `vite.config.ts` and `server/index.js`

## 📦 What Was Built

- Backend API server with Express
- MongoDB schemas for Users, Trips, Bookings
- JWT authentication
- Complete frontend with all components integrated
- API client library
- Toast notifications
- Loading states and error handling

Enjoy your fully functional travel agency platform! 🎉

