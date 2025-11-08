# Blogging Platform - Backend API

Backend API for the blogging and content publishing platform built with Node.js, Express, and MongoDB.

## Features

- JWT-based authentication
- Post CRUD operations with draft support
- Tag-based filtering
- Comment system
- Input sanitization and profanity filtering
- Analytics (views, likes, comments)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogging-platform
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

3. Start the server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Posts
- `GET /api/posts` - Get all published posts (with optional tag filter)
- `GET /api/posts/:slug` - Get a single post by slug
- `POST /api/posts` - Create a new post (auth required)
- `PUT /api/posts/:id` - Update a post (auth required)
- `DELETE /api/posts/:id` - Delete a post (auth required)
- `GET /api/posts/author/drafts` - Get all drafts (auth required)
- `POST /api/posts/:id/like` - Like/Unlike a post (auth required)

### Comments
- `GET /api/comments/post/:postId` - Get all comments for a post
- `POST /api/comments` - Create a comment (auth required)
- `PUT /api/comments/:id` - Update a comment (auth required)
- `DELETE /api/comments/:id` - Delete a comment (auth required)

### Tags
- `GET /api/tags` - Get all tags with post counts

### Users
- `GET /api/users/me` - Get current user profile (auth required)
- `GET /api/users/:id/stats` - Get user statistics
- `GET /api/users/:id/posts` - Get all posts by a user

