# Stacknote

A full-stack blogging platform built with the MERN stack, where you can read, write and share what you're learning.

**Live demo:** https://blog-app-iota-peach.vercel.app

## Features

- **Authentication:** register and log in with JWTs in httpOnly cookies, bcrypt password hashing and refresh token rotation
- **Posts:** rich-text editor, categories, tags, edit and delete
- **Feed:** infinite scroll with cursor-based pagination and category filtering
- **Search:** full-text search, with title matches weighted higher than content
- **Engagement:** likes (one per user per post) and comments
- **Profiles:** avatar upload (Cloudinary), bio and password change
- **Roles:** admins can create categories and delete any post or comment
- **UI:** responsive layout with light and dark themes

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite, React Router, Tailwind CSS 4, Axios, React Hook Form, Quill |
| Backend | Node.js, Express 5, Mongoose |
| Database | MongoDB |
| Services | Cloudinary (images), Vercel (frontend), Render (backend) |

## Security

- Ownership and role checks on protected actions
- Post HTML sanitized on the server against XSS
- Rate limiting, with stricter limits on login and registration
- Helmet security headers, CORS and Origin allowlist
- MongoDB operator sanitization on request bodies

## Project Structure

```
backend/
  server.js
  src/
    config/        database connection
    controllers/   request handlers
    middlewares/   auth, admin, uploads, errors
    models/        User, Post, Comment, Like, Category
    routes/        API routes
    services/      Cloudinary
    utils/         tokens, cookies, HTML sanitizer
frontend/
  src/
    api/           Axios client and API calls
    components/    UI components
    context/       auth state
    hooks/         useAuth, useInfinitePosts
    pages/         route pages
    routes/        route guards
    utils/         helpers
```

## Getting Started

### Prerequisites

- Node.js 22.12 or later
- A MongoDB database (local or Atlas)
- A Cloudinary account

### 1. Clone the repository

```bash
git clone https://github.com/akash-s-hub/Blog-App.git
cd Blog-App
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173

ACCESS_TOKEN_SECRET=a_long_random_string
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_SECRET=another_long_random_string
REFRESH_TOKEN_EXPIRY=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

```bash
npm run dev
```

### 3. Set up the frontend

In a second terminal, from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. In development, Vite proxies `/api` to `http://localhost:5000`.

### 4. Add a category

A post needs a category, so add at least one. In `mongosh` or MongoDB Compass:

```js
db.categories.insertOne({ name: "javascript", slug: "javascript" })
```

To make a user an admin:

```js
db.users.updateOne({ username: "your_username" }, { $set: { role: "admin" } })
```

## API Reference

All routes start with `/api`.

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| POST | `/auth/register` | Create an account | Public |
| POST | `/auth/login` | Log in | Public |
| POST | `/auth/refresh` | Rotate tokens | Refresh cookie |
| POST | `/auth/logout` | Log out | Refresh cookie |
| GET, PUT | `/auth/me` | View or update own profile | Logged in |
| PUT | `/auth/me/password` | Change password | Logged in |
| GET | `/posts` | List posts (`limit`, `cursor`, `category`) | Public |
| GET | `/posts/:slug` | Get one post | Public |
| GET | `/posts/user/:userId` | Posts by a user | Public |
| POST | `/posts` | Create a post | Logged in |
| PUT | `/posts/:postId` | Update a post | Author |
| DELETE | `/posts/:postId` | Delete a post | Author or admin |
| GET | `/posts/:postId/comments` | List comments | Public |
| POST | `/posts/:postId/comments` | Add a comment | Logged in |
| DELETE | `/posts/:postId/comments/:commentId` | Delete a comment | Comment author, post author or admin |
| POST | `/posts/:postId/like` | Like or unlike | Logged in |
| GET | `/posts/:postId/like/status` | Check like status | Logged in |
| GET | `/categories` | List categories | Public |
| POST | `/categories` | Create a category | Admin |
| GET | `/search?q=` | Search posts | Public |

## Deployment

- **Frontend (Vercel):** set the root directory to `frontend`. `vercel.json` rewrites `/api` requests to the backend, so change that URL if you deploy your own.
- **Backend (Render):** set the root directory to `backend`, use `npm start`, add the environment variables above, set `NODE_ENV=production` and set `FRONTEND_URL` to your Vercel URL.

## Author

**Akash Sahoo**: [LinkedIn](https://www.linkedin.com/in/akash-sahoo-5152k/)
