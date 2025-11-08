# Blogging & Content Publishing Platform

A modern, minimal blogging platform built with the MERN stack (MongoDB, Express, React, Node.js). This platform provides a distraction-free space for writers to draft, publish, and share content with full control over their published work.

## Features

### Core Features
- ✅ **Post Management**: Create, edit, draft, and publish posts with Markdown support
- ✅ **Tag System**: Categorize and filter posts by tags
- ✅ **Comment System**: Reader engagement through comments
- ✅ **User Authentication**: JWT-based secure authentication
- ✅ **Author Dashboard**: Manage posts, view stats, and track engagement
- ✅ **Autosave**: Automatic draft saving every 30 seconds
- ✅ **Security**: Input sanitization and profanity filtering
- ✅ **Analytics**: Track views, likes, and comment counts

### Frontend Pages
- Home/Feed: Display all published posts with tag filtering
- Post Editor: Markdown-based editor with preview
- Post Detail: Reader-friendly view with comment section
- Author Dashboard: Manage drafts, view stats, and publish updates
- Authentication: Login and registration pages

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT for authentication
- DOMPurify for input sanitization
- Bad-words for profanity filtering

### Frontend
- React 18
- React Router for navigation
- React Markdown for content rendering
- Axios for API calls
- React Hot Toast for notifications
- Vite for build tooling

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogging-platform
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Create a `.env` file:
```bash
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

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

## Project Structure

```
PROJECT/
├── backend/
│   ├── models/          # MongoDB models (User, Post, Comment)
│   ├── routes/          # API routes
│   ├── middleware/      # Auth and sanitization middleware
│   ├── server.js        # Express server setup
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context (Auth)
│   │   └── App.jsx      # Main app component
│   └── package.json
└── README.md
```

## Deployment

### Backend (Render)
1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard
3. Deploy the backend service

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variable: `VITE_API_URL` pointing to your backend URL

### Database (MongoDB Atlas)
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get connection string and update `MONGODB_URI` in backend `.env`

## Acceptance Criteria Met

✅ Published post accessible via unique slug  
✅ Comments load and post in real-time  
✅ Markdown editor with autosave  
✅ Tag-based filtering  
✅ Author dashboard with analytics  
✅ JWT authentication  
✅ Input sanitization and security  

## Future Enhancements (Stretch Goals)

- [ ] Monetization simulation via subscription paywall
- [ ] AI-based content summarization
- [ ] Image embedding support
- [ ] SEO optimization with SSR/prerendering
- [ ] Rich text WYSIWYG editor option
- [ ] Email notifications
- [ ] Social sharing features

## License

This project is open source and available under the MIT License.

