# Blogging Platform - Frontend

Frontend application for the blogging and content publishing platform built with React and Vite.

## Features

- Modern, responsive UI
- Markdown editor with preview
- Real-time comments
- Tag-based filtering
- Author dashboard with analytics
- JWT authentication

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional, defaults to localhost:5000):
```bash
VITE_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Pages

- `/` - Home/Feed page with all published posts
- `/post/:slug` - Individual post detail page
- `/login` - Login page
- `/register` - Registration page
- `/editor` - Create new post
- `/editor/:id` - Edit existing post
- `/dashboard` - Author dashboard with stats and post management

## Scripts

- `npm run dev`: Runs the development server for both backend and frontend concurrently

"scripts": {
  "dev": "concurrently \"npm --prefix backend run dev\" \"npm --prefix frontend run dev\""
}

