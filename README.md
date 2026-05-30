# Login Application

A simple login application built with Node.js, Express, and JWT for authentication.

## Features

- User registration and login
- Email and password validation
- Password minimum length of 8 characters
- Password hashing using bcrypt
- JWT-based authentication
- Local storage of tokens
- Protected dashboard view
- Logout functionality
- Visual error and success messages
- Duplicate user prevention
- Backend organized with routes and controllers
- Simple in-memory database (for demonstration)
- Responsive design suitable for students
- No plain text password storage
- No sensitive information exposed in server responses

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:
   ```
   npm install
   ```

## Running the Application

To start the server:
```
npm start
```

For development with auto-restart:
```
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
login-app/
├── public/
│   ├── index.html      # Main HTML file
│   ├── styles.css      # CSS styling
│   └── app.js          # Frontend JavaScript
├── server.js           # Backend server with Express
├── package.json        # Project dependencies and scripts
└── README.md           # This file
```

## How It Works

### Backend (server.js)
- Uses Express.js for handling HTTP requests
- Implements JWT authentication middleware
- Uses bcrypt for password hashing
- Stores users in memory (for demonstration purposes)
- Provides API endpoints for:
  - `/api/register` - User registration
  - `/api/login` - User login
  - `/api/dashboard` - Protected dashboard route
  - `/api/logout` - Logout endpoint

### Frontend (public/)
- HTML/CSS/JavaScript for the user interface
- Local storage for JWT tokens
- Form validation
- Protected routes handling
- Responsive design

## Security Notes

⚠️ **Important**: This application is for educational purposes only.

- The JWT secret is hardcoded and should be stored in environment variables in production
- The user storage is in-memory and reset when the server restarts
- For production use, replace with a proper database (MongoDB, PostgreSQL, etc.)
- Add HTTPS in production
- Implement proper error logging
- Add rate limiting to prevent brute force attacks

## API Endpoints

### POST `/api/register`
Register a new user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

### POST `/api/login`
Login an existing user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

### GET `/api/dashboard`
Access protected dashboard (requires JWT token in Authorization header)

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Welcome to your dashboard",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

### POST `/api/logout`
Logout user (client-side token removal)

**Response:**
```json
{
  "message": "Logged out successfully"
}
```

## Browser Compatibility

This application uses modern web features and works best in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational use.