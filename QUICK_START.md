# Quick Start for Railway Deployment

## 🚀 30-Second Setup

### Step 1: MongoDB Atlas Setup (5 minutes)
1. Create free MongoDB account at mongodb.com
2. Create M0 cluster
3. Create user `taskmanager` with password
4. Copy connection string and save it

### Step 2: Push to GitHub (2 minutes)
```bash
cd /home/descent0/TASK_MAN_2/TaskManager
git add .
git commit -m "Task Manager - Ready for deployment"
git push
```

### Step 3: Deploy to Railway (3 minutes)
1. Go to railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Select TaskManager repository
4. Click "Deploy"

### Step 4: Configure on Railway (2 minutes)
Once deployed:
1. Go to project settings
2. Add environment variables:
   - `MONGO_URI`: Your MongoDB connection string
   - `JWT_SECRET`: `your_secret_here_change_me_1234567890`
   - `NODE_ENV`: `production`

### ✅ Done! Your app is live in ~10 minutes

---

## 🧪 Local Testing Before Deployment

```bash
# Install all dependencies
npm run install-all

# Build frontend
npm run build-frontend

# Start backend (in separate terminal)
cd backend
npm start

# Frontend will be served at http://localhost:5000
# API at http://localhost:5000/api/
```

## 📝 Test Checklist

- [ ] Register new user
- [ ] Login with credentials
- [ ] Create project
- [ ] Create tasks in project
- [ ] Update task status
- [ ] Update task priority
- [ ] View dashboard stats
- [ ] Logout and re-login

## 🔧 If Something Goes Wrong

### Build error on Railway?
- Check all files are committed to git
- Verify package.json exists in root

### Cannot connect to MongoDB?
- Verify MONGO_URI is set in Railway variables
- Check MongoDB network access allows Railway IP
- Ensure password doesn't have special characters

### Frontend shows blank page?
- Check browser console for JavaScript errors
- Verify dist folder built successfully locally
- Check that API_BASE_URL environment variable works

## 📊 After Deployment

- Navigate to your Railway domain
- Your app will be at `https://your-project.railway.app`
- API endpoints at `https://your-project.railway.app/api/`
- View logs in Railway dashboard

## 🛠️ Make Changes

Any push to main branch will trigger automatic redeployment:

```bash
# Make changes
git add .
git commit -m "Your changes"
git push

# Railway automatically rebuilds and deploys
```

## 📚 Full Documentation

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions and troubleshooting.

---

**Need Help?**
- Check browser DevTools console for errors
- Review Railway build logs
- Verify MongoDB is running and accessible
- Ensure all environment variables are set

Happy deploying! 🎉
