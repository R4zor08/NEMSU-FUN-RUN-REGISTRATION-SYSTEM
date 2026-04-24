# NEMSU Fun Run Registration System

A full-stack MERN application for managing NEMSU Fun Run event registrations with MongoDB Atlas, Express.js, React, and Node.js.

## Tech Stack

- **Database**: MongoDB Atlas (cloud)
- **Backend**: Express.js + Mongoose ODM + JWT Authentication
- **Frontend**: React + Vite + TailwindCSS + shadcn/ui + Lucide Icons
- **State Management**: React Context API
- **Routing**: React Router v6
- **Charts**: Recharts

## Project Structure

```
nemsu-fun-run/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # UI components (shadcn/ui, layout)
│   │   ├── pages/         # Page components
│   │   ├── context/       # AuthContext
│   │   ├── services/      # API service
│   │   └── lib/           # Utilities
│   └── public/            # Static assets
├── server/                 # Express backend
│   ├── config/            # Database config
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Auth, upload middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   └── utils/             # QR code, receipt utilities
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18+ 
- MongoDB Atlas account (free tier works)
- Git

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp config/env.example .env
```

4. Edit `.env` with your MongoDB Atlas connection string:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/nemsu_fun_run?retryWrites=true&w=majority
JWT_SECRET=your_secure_random_secret_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

5. Start the server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## Default Admin Credentials

- **Username**: admin
- **Password**: admin123

*Note: The default admin user is automatically created on first server startup. Change this password in production.*

## Features

### For Participants
- User registration and login
- Event registration (3K, 5K, 10K categories)
- Profile management with photo upload
- QR code generation for event check-in
- Receipt download
- Dashboard with event details and race kit information

### For Administrators
- Admin login with JWT authentication
- Dashboard with statistics and charts
- Participant management (CRUD operations)
- Payment tracking
- Race kit distribution tracking
- Export participants to CSV
- Real-time registration trends

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/me` - Get current user

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `POST /api/user/upload-profile-picture` - Upload profile picture

### Registration
- `POST /api/registration/register-event` - Register for event
- `POST /api/registration/generate-qrcode` - Generate QR code
- `GET /api/registration/generate-receipt` - Download receipt

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/participants` - Get all participants
- `GET /api/admin/participants/:id` - Get single participant
- `PUT /api/admin/participants/:id` - Update participant
- `DELETE /api/admin/participants/:id` - Delete participant
- `GET /api/admin/export-participants` - Export CSV

## Development

### Server (Express)
```bash
cd server
npm run dev  # With nodemon
npm start   # Production
```

### Client (React)
```bash
cd client
npm run dev  # Development
npm run build  # Production build
```

## License

ISC