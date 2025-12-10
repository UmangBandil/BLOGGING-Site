# Setup Guide - Full Stack Blogging Site

This guide will help you get the blogging site up and running on your local machine.

## Prerequisites

Make sure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (v5 or higher) OR Docker

## Option 1: Setup with MongoDB Local Installation

### Step 1: Install MongoDB
- **Windows**: [Download MongoDB Community Server](https://www.mongodb.com/try/download/community)
- **Mac**: `brew install mongodb-community`
- **Linux**: Follow [official docs](https://docs.mongodb.com/manual/administration/install-on-linux/)

### Step 2: Start MongoDB
```bash
# Windows - Open Command Prompt as Admin
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

## Option 2: Setup with Docker (Recommended)

### Step 1: Install Docker
- [Download Docker Desktop](https://www.docker.com/products/docker-desktop)

### Step 2: Start MongoDB Container
```bash
docker-compose up -d
```

This will start MongoDB on `mongodb://localhost:27017`

To stop: `docker-compose down`

## Project Setup

### Step 1: Clone and Install Dependencies
```bash
cd BLOGGING-Site
npm install
```

This will install dependencies for both server and client (monorepo setup).

### Step 2: Configure Environment Variables

Create `.env` file in the `server` folder:

```bash
cd server
cp .env.example .env
```

Edit the `.env` file with your settings:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogging-site
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### Step 3: Start Development Servers

From the root directory:
```bash
npm run dev
```

This will start both servers concurrently:
- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3000

### Alternative: Start Servers Individually

```bash
# Terminal 1 - Start Backend
npm run dev:server

# Terminal 2 - Start Frontend
npm run dev:client
```

## Testing the Application

### 1. Create an Account
- Go to http://localhost:3000
- Click "Sign up"
- Fill in your details and create an account

### 2. Create a Post
- After signing in, click "Write"
- Fill in the post details
- Click "Publish" to publish or "Save Draft" to save as draft

### 3. View Posts
- Go to home page to see all published posts
- Click on any post to view the full post and comments

### 4. Interact with Posts
- Like posts
- Leave comments
- Follow other users
- View user profiles

## Project Structure

```
BLOGGING-Site/
├── server/                          # Backend
│   ├── src/
│   │   ├── index.ts                 # Entry point
│   │   ├── middleware/
│   │   │   └── auth.ts              # JWT authentication
│   │   ├── models/                  # MongoDB models
│   │   │   ├── User.ts
│   │   │   ├── Post.ts
│   │   │   └── Comment.ts
│   │   ├── routes/                  # API routes
│   │   │   ├── auth.ts
│   │   │   ├── posts.ts
│   │   │   ├── comments.ts
│   │   │   └── users.ts
│   │   └── utils/
│   │       └── password.ts          # Password hashing
│   ├── package.json
│   ├── tsconfig.json
│   └── .env                         # Environment variables
├── client/                          # Frontend
│   ├── src/
│   │   ├── api.ts                   # Axios instance & API calls
│   │   ├── store.ts                 # Zustand store
│   │   ├── components/              # Reusable components
│   │   │   ├── Navbar.tsx
│   │   │   ├── PostCard.tsx
│   │   │   └── Comments.tsx
│   │   ├── pages/                   # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── PostDetail.tsx
│   │   │   ├── SignIn.tsx
│   │   │   ├── SignUp.tsx
│   │   │   ├── WritePost.tsx
│   │   │   └── UserProfile.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── package.json                     # Root package.json
└── docker-compose.yml               # Docker configuration
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Posts
- `GET /api/posts` - Get all published posts
- `POST /api/posts` - Create new post (protected)
- `GET /api/posts/:id` - Get single post
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)
- `POST /api/posts/:id/like` - Like post (protected)

### Comments
- `POST /api/comments/:postId` - Create comment (protected)
- `PUT /api/comments/:id` - Update comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected)
- `POST /api/comments/:id/like` - Like comment (protected)

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update profile (protected)
- `POST /api/users/:id/follow` - Follow/unfollow user (protected)

## Build for Production

### Build All
```bash
npm run build
```

### Build Individual
```bash
npm run build:server
npm run build:client
```

### Start Production Server
```bash
npm start
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify MongoDB is listening on port 27017

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process (replace PID)
kill -9 <PID>
```

### npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### CORS Errors
- Ensure backend is running on http://localhost:5000
- Check that the Vite proxy is configured correctly

## Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload during development
2. **MongoDB Compass**: Use [MongoDB Compass](https://www.mongodb.com/products/compass) to visualize your database
3. **Postman**: Use [Postman](https://www.postman.com/) to test API endpoints
4. **Browser DevTools**: React DevTools extension for inspecting components

## Next Steps

1. Customize the UI with your own branding
2. Add more features like:
   - Email notifications
   - Image upload
   - Search functionality
   - Rich text editor
   - User recommendations
   - Analytics
3. Deploy to production (Heroku, Vercel, AWS, etc.)

## Support

For issues or questions:
1. Check the README.md for more details
2. Review the API documentation
3. Check browser console for errors
4. Check server logs for backend issues
