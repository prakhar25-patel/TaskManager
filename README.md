# Task Manager - Full Stack Application

A comprehensive task management application with role-based access control, project management, and task tracking.

## Features

✅ **User Authentication** - Secure signup/login with JWT  
✅ **Project Management** - Create, manage, and collaborate on projects  
✅ **Task Tracking** - Create, assign, and track task status  
✅ **Role-Based Access** - Admin and Member roles with proper permissions  
✅ **Dashboard** - Real-time task statistics (Total, To Do, In Progress, Done, Overdue)  
✅ **Kanban Board** - Drag-and-drop task status management  
✅ **Responsive Design** - Works on desktop, tablet, and mobile devices  

## Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- Bcrypt for password hashing
- Joi for input validation

**Frontend:**
- React 19 with Vite
- React Router for navigation
- Axios for API calls
- Tailwind CSS (configured)

## Installation

### Prerequisites
- Node.js 18+ and npm
- MongoDB connection string (Atlas or local)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TaskManager
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Configure environment variables**
   
   **Backend (.env)**
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   NODE_ENV=development
   ```

   **Frontend (.env)**
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_APP_ENV=development
   ```

4. **Start the application**
   
   **Development:**
   ```bash
   npm run dev
   ```
   This will run both frontend (Vite) and backend concurrently.

   **Production:**
   ```bash
   npm run build-frontend
   npm start
   ```

## Project Structure

```
TaskManager/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth middleware
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── validators/      # Input validation
│   ├── app.js          # Express app
│   ├── server.js       # Server entry
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Auth context
│   │   ├── config/      # API configuration
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── .env
├── .env.example
├── README.md
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Projects
- `GET /api/projects` - Get all projects (protected)
- `POST /api/projects` - Create project (protected)
- `GET /api/projects/:projectId` - Get project details (protected)
- `PATCH /api/projects/:projectId/add-member` - Add team member (protected)
- `PATCH /api/projects/:projectId/remove-member` - Remove team member (protected)

### Tasks
- `GET /api/tasks/project/:projectId` - Get project tasks (protected)
- `POST /api/tasks` - Create task (protected)
- `PATCH /api/tasks/:taskId` - Update task (protected)
- `DELETE /api/tasks/:taskId` - Delete task (protected)

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID

## Deployment

### Deploy to Railway

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <repository-url>
   git push -u origin main
   ```

2. **Connect to Railway**
   - Go to [Railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub"
   - Connect your GitHub account and select this repository

3. **Configure Environment Variables on Railway**
   - Add `MONGO_URI` with your MongoDB Atlas connection string
   - Add `JWT_SECRET` with a secure random string
   - Add `NODE_ENV=production`
   - Frontend uses the backend API automatically (same domain)

4. **Deploy**
   - Railway will automatically detect package.json and run `npm start`
   - The Procfile ensures correct build process
   - Frontend is built and served from backend

### Live Application
- Your app will be available at `https://<railway-domain>`
- API endpoints at `https://<railway-domain>/api/`

## Usage

1. **Register** - Create a new account
2. **Login** - Sign in with your credentials
3. **Create Project** - Click "Create Project" on dashboard
4. **Add Tasks** - Click "Add Task" in project view
5. **Manage Tasks** - Edit status, priority, due dates
6. **Track Progress** - View statistics and overdue tasks

## Role-Based Permissions

### Admin Role
- Full access to all projects
- Manage all users
- Create projects as owner

### Member Role
- Access only to assigned projects
- Create and manage tasks
- View project information

## Security Features

- ✅ Password hashing with Bcrypt
- ✅ JWT-based authentication
- ✅ Protected API routes
- ✅ Input validation with Joi
- ✅ CORS configuration
- ✅ Environment variable management

## Error Handling

The application includes comprehensive error handling:
- Validation error messages
- Proper HTTP status codes
- User-friendly error alerts
- Server error logging

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Frontend: Vite for fast HMR and optimized builds
- Backend: Express.js for fast routing
- Database: MongoDB with indexed queries
- Static files: Served with caching headers

## Troubleshooting

### Cannot connect to MongoDB
- Verify MONGO_URI is correct
- Check MongoDB Atlas network access
- Ensure whitelist includes your IP

### Frontend showing "Cannot GET /"
- Run `npm run build-frontend` to build frontend
- Check backend is serving static files

### API requests failing
- Verify backend is running on correct port
- Check VITE_API_BASE_URL in frontend .env
- Look at network tab in DevTools

## Future Enhancements

- [ ] Task comments and activity feed
- [ ] File attachments
- [ ] Real-time collaboration with WebSockets
- [ ] Email notifications
- [ ] Advanced filtering and search
- [ ] Task templates
- [ ] Time tracking

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

---

**Live Demo:** [https://taskmanager.railway.app](https://taskmanager.railway.app)  
**GitHub Repository:** [link-to-repo]

Happy task managing! 🚀
