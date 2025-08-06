# PACTA Backend

A Node.js Express backend API for the PACTA project management platform.

## Features

- **Authentication & Authorization**: JWT-based authentication
- **User Management**: User profiles, avatars, skills tracking
- **Project Management**: CRUD operations for projects with image uploads
- **Comments System**: Threaded comments on projects
- **File Uploads**: Image upload support using Multer
- **Search & Filtering**: Advanced search capabilities
- **Security**: Rate limiting, CORS, Helmet security headers
- **Database**: MongoDB with Mongoose ODM

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express Validator

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)
- `PUT /api/auth/avatar` - Update user avatar (protected)

### Users
- `GET /api/users` - Get all users (with pagination and search)
- `GET /api/users/id/:id` - Get user by ID
- `GET /api/users/username/:username` - Get user by username

### Projects
- `GET /api/projects` - Get all projects (with pagination and search)
- `GET /api/projects/:id` - Get project by ID
- `GET /api/projects/user/:userId` - Get projects by user
- `POST /api/projects` - Create new project (protected)
- `PUT /api/projects/:id` - Update project (protected, owner only)
- `DELETE /api/projects/:id` - Delete project (protected, owner only)

### Comments
- `GET /api/comments/project/:projectId` - Get comments for a project
- `POST /api/comments` - Create new comment (protected)
- `PUT /api/comments/:id` - Update comment (protected, owner only)
- `DELETE /api/comments/:id` - Delete comment (protected, owner only)

## Setup & Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pacta-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Copy `.env.example` to `.env` and configure your environment variables:
   ```bash
   cp .env.example .env
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## Environment Variables

```env
NODE_ENV=development
PORT=5000

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/pacta

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# File Upload Configuration
MAX_FILE_SIZE=10485760
UPLOAD_PATH=uploads/

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## Project Structure

```
src/
├── config/          # Database and other configurations
├── controllers/     # Route controllers
├── middleware/      # Express middleware
├── models/          # Mongoose models
├── routes/          # Express routes
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
└── server.ts        # Main server file
```

## Data Models

### User
- Username, email, password (hashed)
- Full name, bio, location, website
- Skills array, avatar image
- Timestamps

### Project
- Title, description, technologies
- GitHub URL, live URL, image
- Author reference
- Timestamps

### Comment
- Content, author reference
- Project reference
- Timestamps

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Rate limiting
- CORS protection
- Security headers with Helmet
- Input validation and sanitization
- File upload restrictions

## Scripts

- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm test` - Run tests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License
