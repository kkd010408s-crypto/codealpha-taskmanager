# 🚀 Complete Setup Guide - TaskFlow Project

This guide will walk you through setting up and running the TaskFlow project from scratch.

## 📋 Prerequisites

Before starting, make sure you have:

1. **Node.js** installed (v16 or higher)
   - Check: `node --version`
   - Download from: https://nodejs.org/

2. **npm** (comes with Node.js)
   - Check: `npm --version`

3. **Code Editor** (VS Code recommended)
   - Download from: https://code.visualstudio.com/

4. **Git** (for version control)
   - Check: `git --version`
   - Download from: https://git-scm.com/

## 🔧 Step-by-Step Setup

### Step 1: Navigate to Project Directory

```bash
cd "c:\Users\DNVS Krishna Koushik\OneDrive\Desktop\codealpha task manager\project-management-tool"
```

### Step 2: Verify Project Files

Make sure you have these files:
- ✅ package.json
- ✅ tailwind.config.js
- ✅ postcss.config.js
- ✅ vite.config.js
- ✅ src/ folder with all components

### Step 3: Install Dependencies

```bash
npm install
```

**What this does:**
- Installs React and React DOM
- Installs Vite (build tool)
- Installs Tailwind CSS and its dependencies
- Installs ESLint for code quality

**Expected output:**
```
added XX packages, and audited XX packages in XXs
```

### Step 4: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
VITE v8.0.12  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 5: Open in Browser

1. Open your browser
2. Go to: `http://localhost:5173`
3. You should see the TaskFlow application!

## 🎯 Testing the Application

### Test 1: Create a Project

1. Click **"+ New Project"** in the sidebar
2. Enter name: "My First Project"
3. Enter description: "Testing the app"
4. Click **"Add"**
5. ✅ Project should appear in sidebar

### Test 2: Add a Task

1. Click on your project in the sidebar
2. Click **"+ Add Task"** button
3. Enter title: "Test Task"
4. Select priority: "High"
5. Click **"Add Task"**
6. ✅ Task should appear in "To Do" column

### Test 3: Move a Task

1. Find your task in "To Do" column
2. Click **"→ In Progress"** button
3. ✅ Task should move to "In Progress" column

### Test 4: Add a Comment

1. Click the eye icon on your task
2. Type a comment: "This is working!"
3. Click **"Add"**
4. ✅ Comment should appear with timestamp

### Test 5: Check localStorage

1. Open browser DevTools (F12)
2. Go to "Application" tab
3. Click "Local Storage" → "http://localhost:5173"
4. ✅ You should see "projects" and "tasks" entries

### Test 6: Refresh Page

1. Refresh the browser (F5)
2. ✅ All your data should still be there!

## 📦 Building for Production

### Build the Project

```bash
npm run build
```

**What this does:**
- Creates optimized production files
- Outputs to `dist/` folder
- Minifies JavaScript and CSS
- Optimizes images and assets

**Expected output:**
```
vite v8.0.12 building for production...
✓ XX modules transformed.
dist/index.html                   X.XX kB
dist/assets/index-XXXXX.css       X.XX kB
dist/assets/index-XXXXX.js        XXX.XX kB
✓ built in XXXms
```

### Preview Production Build

```bash
npm run preview
```

Opens production build at: `http://localhost:4173`

## 🌐 Deployment Guide

### Option 1: Deploy to Vercel (Recommended)

#### Method A: Using Vercel Website

1. **Push to GitHub first:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - TaskFlow project"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/taskflow.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to https://vercel.com
   - Click "Sign Up" and sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel auto-detects Vite settings
   - Click "Deploy"
   - Wait 1-2 minutes
   - ✅ Your app is live!

#### Method B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow the prompts
```

### Option 2: Deploy to Netlify

#### Method A: Drag and Drop

1. Build the project:
   ```bash
   npm run build
   ```

2. Go to https://netlify.com
3. Sign up/Login
4. Drag the `dist` folder to Netlify
5. ✅ Your app is live!

#### Method B: Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod

# Select the dist folder when prompted
```

### Option 3: Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Update `package.json`:
   ```json
   {
     "homepage": "https://YOUR_USERNAME.github.io/taskflow",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/taskflow/',
     plugins: [react()],
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## 🐛 Common Issues & Solutions

### Issue 1: "npm: command not found"

**Solution:**
- Install Node.js from https://nodejs.org/
- Restart your terminal
- Verify: `node --version`

### Issue 2: Port 5173 already in use

**Solution:**
```bash
# Kill the process using the port
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F

# Or change the port in vite.config.js:
export default defineConfig({
  server: {
    port: 3000
  }
})
```

### Issue 3: Tailwind styles not working

**Solution:**
1. Check `tailwind.config.js` exists
2. Check `postcss.config.js` exists
3. Restart dev server:
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

### Issue 4: "Module not found" errors

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue 5: Build fails

**Solution:**
```bash
# Clear cache and rebuild
npm run build -- --force
```

### Issue 6: Data not saving

**Solution:**
- Check browser console for errors (F12)
- Clear localStorage and try again:
  ```javascript
  // In browser console:
  localStorage.clear()
  ```
- Refresh the page

## 📱 Testing on Mobile

### Using Local Network

1. Start dev server:
   ```bash
   npm run dev -- --host
   ```

2. Note your local IP (shown in terminal)

3. On your phone, open browser and go to:
   ```
   http://YOUR_IP:5173
   ```

## 🔍 Code Quality Checks

### Run Linter

```bash
npm run lint
```

Checks for code quality issues.

### Fix Linting Issues

```bash
npm run lint -- --fix
```

## 📊 Project Statistics

Check project size:
```bash
# After building
npm run build

# Check dist folder size
# Windows:
dir dist /s
```

## 🎓 Next Steps

After successful setup:

1. ✅ Explore the code in `src/` folder
2. ✅ Read component files to understand structure
3. ✅ Try modifying colors in Tailwind classes
4. ✅ Add your own features
5. ✅ Deploy to show in your portfolio

## 📚 Additional Resources

- **React Docs**: https://react.dev/
- **Vite Docs**: https://vitejs.dev/
- **Tailwind Docs**: https://tailwindcss.com/
- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com/

## 💡 Tips for Demo/Interview

1. **Start with a clean slate:**
   - Clear localStorage before demo
   - Show creating everything from scratch

2. **Highlight features:**
   - Create project → Add tasks → Move tasks → Add comments
   - Show responsive design (resize browser)

3. **Explain the code:**
   - Show Context API usage
   - Explain localStorage implementation
   - Discuss component structure

4. **Discuss improvements:**
   - What you would add next
   - How you would scale it
   - Backend integration ideas

## ✅ Checklist

Before considering setup complete:

- [ ] Node.js and npm installed
- [ ] Project dependencies installed
- [ ] Dev server runs without errors
- [ ] Can create projects
- [ ] Can add tasks
- [ ] Can move tasks between columns
- [ ] Can add comments
- [ ] Data persists after refresh
- [ ] Production build works
- [ ] Deployed to hosting platform
- [ ] Tested on mobile device

## 🎉 Success!

If you've completed all steps, congratulations! Your TaskFlow project is ready to showcase.

---

**Need Help?**
- Check the main README.md for more details
- Review component code for implementation details
- Test each feature thoroughly before demo
