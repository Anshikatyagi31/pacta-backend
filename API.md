# PACTA API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Health Check
```http
GET /api/health
```

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "string",
  "email": "string", 
  "password": "string",
  "fullName": "string"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "string",
  "password": "string"
}
```

#### Get Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

#### Update Profile (Protected)
```http
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "string",
  "bio": "string",
  "location": "string", 
  "website": "string",
  "skills": ["string"]
}
```

#### Update Avatar (Protected)
```http
PUT /api/auth/avatar
Authorization: Bearer <token>
Content-Type: multipart/form-data

avatar: <image-file>
```

### Users

#### Get All Users
```http
GET /api/users?page=1&limit=10&q=search&skills=React,Node.js
```

#### Get User by ID
```http
GET /api/users/id/{userId}
```

#### Get User by Username
```http
GET /api/users/username/{username}
```

### Projects

#### Get All Projects
```http
GET /api/projects?page=1&limit=10&q=search&technologies=React&author=userId
```

#### Get Project by ID
```http
GET /api/projects/{projectId}
```

#### Get Projects by User
```http
GET /api/projects/user/{userId}
```

#### Create Project (Protected)
```http
POST /api/projects
Authorization: Bearer <token>
Content-Type: multipart/form-data

title: "string"
description: "string"
githubUrl: "string" (optional)
liveUrl: "string" (optional)
technologies: ["string"]
projectImage: <image-file> (optional)
```

#### Update Project (Protected)
```http
PUT /api/projects/{projectId}
Authorization: Bearer <token>
Content-Type: multipart/form-data

title: "string"
description: "string" 
githubUrl: "string"
liveUrl: "string"
technologies: ["string"]
projectImage: <image-file> (optional)
```

#### Delete Project (Protected)
```http
DELETE /api/projects/{projectId}
Authorization: Bearer <token>
```

### Comments

#### Get Comments for Project
```http
GET /api/comments/project/{projectId}?page=1&limit=10
```

#### Create Comment (Protected)
```http
POST /api/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "string",
  "projectId": "string"
}
```

#### Update Comment (Protected)
```http
PUT /api/comments/{commentId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "string"
}
```

#### Delete Comment (Protected)
```http
DELETE /api/comments/{commentId}
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Data retrieved successfully",
  "data": {
    "items": [],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 50,
      "itemsPerPage": 10,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
}
```

## Error Codes

- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `429` - Too Many Requests (rate limited)
- `500` - Internal Server Error

## File Upload

- **Max file size**: 10MB
- **Allowed formats**: Images only (jpg, jpeg, png, gif, webp)
- **Upload paths**:
  - Avatars: `/uploads/avatars/`
  - Project images: `/uploads/projects/`

## Rate Limiting

- **Window**: 15 minutes
- **Max requests**: 100 per IP address
- **Headers**: 
  - `X-RateLimit-Limit`
  - `X-RateLimit-Remaining`
  - `X-RateLimit-Reset`
