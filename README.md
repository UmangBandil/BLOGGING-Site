# Blog - A Full-Stack Blogging Platform

A modern blogging platform similar to Medium, built with Node.js/Express, MongoDB, React, and TypeScript.

## Features

- 📝 **Create & Edit Posts** - Write rich-text posts with markdown support
- 👤 **User Profiles** - Create profiles with bio and avatar
- ❤️ **Like Posts** - Interact with posts and comments
- 💬 **Comments** - Leave comments on posts
- 👥 **Follow Users** - Follow other writers and see their content
- 🔐 **Authentication** - Secure JWT-based authentication
- 🏷️ **Tags** - Organize posts with tags
- 📊 **View Counter** - Track post views
- 📱 **Responsive Design** - Works on all devices

## Tech Stack

### Backend
- **Node.js** & **Express.js** - Server framework
- **MongoDB** & **Mongoose** - Database
- **TypeScript** - Type safety
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Navigation
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd BLOGGING-Site
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup Environment Variables**

Create `.env` file in the `server` folder:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogging-site
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. **Start MongoDB** (if running locally)
```bash
mongod
```

5. **Run the application**

Development mode:
```bash
npm run dev
```

This will start both the backend (port 5000) and frontend (port 3000) concurrently.

Individual commands:
```bash
npm run dev:server  # Start backend only
npm run dev:client  # Start frontend only
```

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Posts
- `GET /api/posts` - Get all published posts
- `POST /api/posts` - Create new post (protected)
- `GET /api/posts/:id` - Get single post
- `PUT /api/posts/:id` - Update post (protected, author only)
- `DELETE /api/posts/:id` - Delete post (protected, author only)
- `POST /api/posts/:id/like` - Like/unlike post (protected)

### Comments
- `POST /api/comments/:postId` - Create comment (protected)
- `PUT /api/comments/:id` - Update comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected)
- `POST /api/comments/:id/like` - Like/unlike comment (protected)

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update profile (protected)
- `POST /api/users/:id/follow` - Follow/unfollow user (protected)

## Project Structure

```
BLOGGING-Site/
├── server/                 # Backend
│   ├── src/
│   │   ├── index.ts       # Entry point
│   │   ├── middleware/
│   │   │   └── auth.ts    # JWT authentication
│   │   ├── models/        # Database models
│   │   ├── routes/        # API routes
│   │   └── utils/         # Utilities
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── client/                # Frontend
│   ├── src/
│   │   ├── api.ts         # API client
│   │   ├── store.ts       # Zustand store
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── package.json
```

## Development

### Building for Production
```bash
npm run build
```

This will:
- Build the backend TypeScript to JavaScript
- Build the frontend React app for production

### Starting Production Server
```bash
npm start
```

## Future Enhancements

- [ ] Email notifications
- [ ] Bookmark posts
- [ ] Search functionality
- [ ] Admin dashboard
- [ ] Image upload
- [ ] Rich text editor improvements
- [ ] Trending posts
- [ ] User recommendations
- [ ] Analytics dashboard
- [ ] Social media sharing

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For support, email support@blogging-site.com or open an issue on GitHub.
