# User Auth App

A simple Node.js API that implements user registration, login, and protected routes using JWT bearer tokens. The application uses Express.js, Mongoose, and follows a basic MVC structure.

## Features

- User registration with hashed passwords
- User login with JWT generation
- Middleware to verify bearer tokens
- Protected route to fetch current user information
- MongoDB connection via Mongoose
- Simple API documentation and sample requests

## Project Structure

- `app.js` - Entry point and Express app configuration
- `config/db.js` - MongoDB connection
- `models/User.js` - User schema
- `controllers/` - Authentication and user controllers
- `routes/` - Auth and user API routes
- `middleware/authMiddleware.js` - JWT verification middleware
- `views/` - Simple landing page view

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Create a `.env` file in the project root with values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/user-auth-app
JWT_SECRET=your_jwt_secret
```

3. Start the application

```bash
npm start
```

4. Open `http://localhost:5000` to see the landing page.

## API Endpoints

### Register a new user

- URL: `POST /api/auth/register`
- Body:
  - `username` (string, required)
  - `email` (string, required)
  - `password` (string, required)

Sample request:

```json
POST /api/auth/register
Content-Type: application/json

{
  "username": "alice",
  "email": "alice@example.com",
  "password": "StrongPass123"
}
```

Sample response:

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "645a2c9c0d5b4a1c2d3e4f5a",
    "username": "alice",
    "email": "alice@example.com"
  }
}
```

### Login an existing user

- URL: `POST /api/auth/login`
- Body:
  - `email` (string, required)
  - `password` (string, required)

Sample request:

```json
POST /api/auth/login
Content-Type: application/json

{
  "email": "alice@example.com",
  "password": "StrongPass123"
}
```

Sample response:

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Get current user info

- URL: `GET /api/users/me`
- Headers:
  - `Authorization: Bearer <token>`

Sample response:

```json
{
  "message": "User information retrieved successfully",
  "user": {
    "id": "645a2c9c0d5b4a1c2d3e4f5a",
    "username": "alice",
    "email": "alice@example.com"
  }
}
```

## Error Handling

The API returns structured errors for missing data, invalid credentials, duplicate email registration, unauthorized access, and invalid or expired tokens.

## Notes

- Use Postman to test these endpoints and to save your request/response examples.
- Ensure MongoDB is running before starting the app.
