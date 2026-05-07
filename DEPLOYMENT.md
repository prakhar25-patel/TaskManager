# Railway Deployment Guide

## Prerequisites
1. GitHub account with the repository pushed
2. MongoDB Atlas account (free tier available)
3. Railway account (railway.app)

## Step-by-Step Deployment

### 1. Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or log in
3. Create a new cluster (M0 free tier)
4. Set up network access:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow access from anywhere" (for simplicity, or add Railway IP)
5. Create a database user:
   - Username: `taskmanager`
   - Password: Generate a strong one
6. Get connection string:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<username>` and `<password>` with your credentials
   - Replace `<dbname>` with `taskmanager`

Example connection string:
```
mongodb+srv://taskmanager:PASSWORD@cluster.mongodb.net/taskmanager?retryWrites=true&w=majority
```

### 2. Push code to GitHub

```bash
cd /home/descent0/TASK_MAN_2/TaskManager
git add .
git commit -m "Initial commit: Task Manager application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/TaskManager.git
git push -u origin main
```

### 3. Deploy on Railway

1. Go to [Railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Authorize GitHub and select the TaskManager repository
5. Railway will automatically detect and start building

### 4. Configure Environment Variables on Railway

In your Railway project dashboard:

1. Go to "Variables" section
2. Add the following:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A strong random string (e.g., use `openssl rand -base64 32`)
   - `NODE_ENV`: `production`
   - `PORT`: `8000` (Railway default)

Example JWT Secret generation:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 5. Configure Build and Start Commands

Railway will automatically:
1. Detect Node.js from package.json
2. Run `npm install` in root
3. Build frontend from root package.json script
4. Start backend server

If needed, add custom start command:
```bash
cd backend && npm install && npm start
```

### 6. Access Your Application

- Railway will generate a public URL
- Your app will be available at: `https://<your-railway-domain>.railway.app`
- API endpoints: `https://<your-railway-domain>.railway.app/api/`

## Troubleshooting

### Build fails with "Cannot find module"
- Check that all dependencies are in package.json
- Ensure node_modules are not in .gitignore

### Frontend showing blank page
- Check that `npm run build-frontend` completes successfully
- Verify frontend/dist exists with index.html
- Check browser console for errors

### MongoDB connection error
- Verify MONGO_URI is correct
- Check MongoDB Atlas network access settings
- Ensure username/password have no special characters or properly URL-encoded

### API requests failing
- Verify API_BASE_URL in frontend points to correct domain
- Check CORS settings in backend/app.js
- Review browser Network tab for error details

## Monitoring and Logs

In Railway dashboard:
1. Click on your project
2. View "Logs" tab for server output
3. Check "Metrics" for performance
4. Set up alerts if needed

## Updating the Application

1. Make changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your changes"
   git push
   ```
3. Railway will automatically detect changes and redeploy

## Environment Variables Security

Never commit:
- Real `.env` files
- API keys
- Database passwords

Always add `.env` to `.gitignore` and set variables in Railway dashboard.

## Performance Tips

1. Enable Railway caching
2. Use MongoDB indexing
3. Implement rate limiting on API
4. Optimize React bundle size
5. Use CDN for static assets

## Cost Estimation

- Railway: Free tier available ($5/month credit)
- MongoDB Atlas: Free tier available (512MB)
- Total cost: $0 - $10/month depending on usage

---

For more help, visit:
- [Railway Documentation](https://docs.railway.app)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)
- [Express.js Guide](https://expressjs.com)
