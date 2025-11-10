# Travel Agent AI - Complete Frontend Application

A modern, AI-powered travel agency platform with MongoDB integration, featuring beautiful UI/UX, user authentication, trip generation, booking management, and admin dashboard.

## 🚀 Features

- **User Authentication**: Sign up, login, and secure session management
- **AI Trip Generator**: Create personalized trip itineraries with AI
- **Booking System**: Book and manage trips with real-time status updates
- **Admin Dashboard**: Comprehensive analytics and management tools
- **MongoDB Integration**: Full database integration for users, trips, and bookings
- **Modern UI/UX**: Beautiful, responsive design with shadcn/ui components
- **Real-time Updates**: Live data synchronization with backend API

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

## 🛠️ Setup Instructions

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb+srv://reeyapasai:Laptop123@cluster0.te72mtg.mongodb.net/?appName=Cluster0
JWT_SECRET=travel-agent-secret-key-2024
PORT=5000
VITE_API_URL=http://localhost:5000
```

### 4. Start the Backend Server

```bash
cd server
npm start
# or for development with auto-reload:
npm run dev
```

The backend server will run on `http://localhost:5000`

### 5. Start the Frontend Development Server

In a new terminal:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
├── server/              # Backend API server
│   ├── index.js        # Express server with MongoDB
│   └── package.json    # Backend dependencies
├── src/
│   ├── components/     # React components
│   │   ├── ui/         # shadcn/ui components
│   │   ├── Login.tsx   # Login page
│   │   ├── Signup.tsx  # Signup page
│   │   ├── TripGenerator.tsx  # Trip generation
│   │   └── Admin*.tsx  # Admin components
│   ├── lib/
│   │   └── api.ts      # API client functions
│   └── App.tsx         # Main app component
└── package.json        # Frontend dependencies
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login user

### Trips
- `POST /api/trips` - Create new trip
- `GET /api/trips` - Get user's trips
- `GET /api/trips/all` - Get all trips (admin)
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user's bookings
- `GET /api/bookings/all` - Get all bookings (admin)
- `PUT /api/bookings/:id` - Update booking status

### Users & Stats
- `GET /api/users` - Get all users (admin)
- `GET /api/stats` - Get dashboard statistics

## 🎨 UI/UX Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark Mode Ready**: Theme support built-in
- **Smooth Animations**: Polished transitions and loading states
- **Toast Notifications**: Real-time feedback for user actions
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Secure token storage

## 📝 Usage

1. **Sign Up**: Create a new account at `/signup`
2. **Login**: Sign in at `/login`
3. **Generate Trip**: Go to `/generate` and fill out the form
4. **Book Trip**: After generating, click "Book This Trip"
5. **Admin Dashboard**: Access at `/admin` (requires authentication)

## 🛠️ Technologies Used

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Authentication**: JWT, bcrypt
- **Charts**: Recharts
- **Notifications**: Sonner

## 📄 License

This project is open source and available for use.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Note**: Make sure to update the MongoDB connection string in the `.env` file with your own credentials before deploying to production.
