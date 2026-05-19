# 🚀 Deployment Guide - TaskFlow

Complete guide to deploy your TaskFlow project to various hosting platforms.

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- ✅ Project builds without errors (`npm run build`)
- ✅ All features work in development mode
- ✅ No console errors in browser DevTools
- ✅ Responsive design tested on different screen sizes
- ✅ localStorage functionality tested
- ✅ Code is committed to Git

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

Vercel is the easiest option and provides automatic deployments from GitHub.

#### Step 1: Push to GitHub

```bash
# Initialize Git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - TaskFlow Project Management Tool"

# Create main branch
git branch -M main

# Add remote repository (replace with your GitHub repo URL)
git remote add origin https://github.com/YOUR_USERNAME/taskflow.git

# Push to GitHub
git push -u origin main
```

#### Step 2: Deploy on Vercel

**Method A: Using Vercel Website (Easiest)**

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** and sign in with GitHub
3. Click **"New Project"**
4. Click **"Import Git Repository"**
5. Select your `taskflow` repository
6. Vercel will auto-detect settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
7. Click **"Deploy"**
8. Wait 1-2 minutes for deployment
9. ✅ Your app is live! You'll get a URL like: `https://taskflow-xyz.vercel.app`

**Method B: Using Vercel CLI**

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (run from project directory)
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? taskflow
# - Directory? ./
# - Override settings? No

# For production deployment
vercel --prod
```

#### Step 3: Configure Custom Domain (Optional)

1. Go to your project on Vercel dashboard
2. Click **"Settings"** → **"Domains"**
3. Add your custom domain
4. Follow DNS configuration instructions

---

### Option 2: Netlify

Netlify is another excellent free hosting option with drag-and-drop deployment.

#### Method A: Drag and Drop (Quickest)

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login
   - Drag the `dist` folder to the deployment area
   - ✅ Your app is live!

#### Method B: Connect to GitHub (Automatic Deployments)

1. Push your code to GitHub (see Vercel Step 1)

2. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click **"New site from Git"**
   - Choose **"GitHub"**
   - Select your repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click **"Deploy site"**

3. **Configure custom domain (Optional):**
   - Go to **"Domain settings"**
   - Add custom domain
   - Follow DNS instructions

#### Method C: Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize and deploy
netlify init

# Or deploy directly
netlify deploy --prod

# When prompted, select:
# - Create & configure a new site
# - Publish directory: dist
```

---

### Option 3: GitHub Pages

Free hosting directly from your GitHub repository.

#### Step 1: Install gh-pages

```bash
npm install --save-dev gh-pages
```

#### Step 2: Update package.json

Add these lines to `package.json`:

```json
{
  "homepage": "https://YOUR_USERNAME.github.io/taskflow",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

#### Step 3: Update vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/taskflow/', // Replace with your repo name
  plugins: [react()],
})
```

#### Step 4: Deploy

```bash
# Push to GitHub first
git add .
git commit -m "Configure for GitHub Pages"
git push

# Deploy to GitHub Pages
npm run deploy
```

#### Step 5: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** → **"Pages"**
3. Source: **"gh-pages"** branch
4. Click **"Save"**
5. ✅ Your app will be live at: `https://YOUR_USERNAME.github.io/taskflow`

---

### Option 4: Render

Free hosting with automatic deployments.

#### Step 1: Push to GitHub

(See Vercel Step 1)

#### Step 2: Deploy on Render

1. Go to [render.com](https://render.com)
2. Sign up/Login with GitHub
3. Click **"New"** → **"Static Site"**
4. Connect your repository
5. Configure:
   - Name: `taskflow`
   - Build Command: `npm run build`
   - Publish Directory: `dist`
6. Click **"Create Static Site"**
7. ✅ Your app is live!

---

### Option 5: Firebase Hosting

Google's hosting platform with free tier.

#### Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

#### Step 2: Login to Firebase

```bash
firebase login
```

#### Step 3: Initialize Firebase

```bash
# Run from project directory
firebase init

# Select:
# - Hosting
# - Create new project or use existing
# - Public directory: dist
# - Single-page app: Yes
# - GitHub auto-deploy: No (or Yes if you want)
```

#### Step 4: Build and Deploy

```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy
```

✅ Your app will be live at: `https://YOUR_PROJECT.web.app`

---

## 🔧 Environment Configuration

### For Different Environments

Create `.env` files for different environments:

**.env.development**
```
VITE_APP_NAME=TaskFlow Dev
VITE_API_URL=http://localhost:5173
```

**.env.production**
```
VITE_APP_NAME=TaskFlow
VITE_API_URL=https://your-domain.com
```

Access in code:
```javascript
const appName = import.meta.env.VITE_APP_NAME;
```

---

## 📊 Post-Deployment Checklist

After deployment, verify:

- ✅ App loads without errors
- ✅ Can create projects
- ✅ Can add tasks
- ✅ Can move tasks between columns
- ✅ Can add comments
- ✅ localStorage works (data persists on refresh)
- ✅ Responsive design works on mobile
- ✅ All buttons and links work
- ✅ No console errors

---

## 🐛 Common Deployment Issues

### Issue 1: Blank Page After Deployment

**Cause**: Incorrect base path in `vite.config.js`

**Solution**:
```javascript
// For root domain (Vercel, Netlify)
export default defineConfig({
  base: '/',
  plugins: [react()],
})

// For subdirectory (GitHub Pages)
export default defineConfig({
  base: '/repo-name/',
  plugins: [react()],
})
```

### Issue 2: 404 on Page Refresh

**Cause**: SPA routing not configured

**Solution for Netlify**: Create `public/_redirects` file:
```
/*    /index.html   200
```

**Solution for Vercel**: Create `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

### Issue 3: Build Fails

**Cause**: Missing dependencies or build errors

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Try building locally
npm run build

# Fix any errors shown
```

### Issue 4: localStorage Not Working

**Cause**: Browser privacy settings or HTTPS issues

**Solution**:
- Ensure site is served over HTTPS
- Check browser console for errors
- Test in incognito mode
- Check browser localStorage settings

---

## 🔒 Security Best Practices

1. **Never commit sensitive data**
   - Add `.env` to `.gitignore`
   - Don't hardcode API keys

2. **Use environment variables**
   ```javascript
   const apiKey = import.meta.env.VITE_API_KEY;
   ```

3. **Keep dependencies updated**
   ```bash
   npm audit
   npm audit fix
   ```

---

## 📈 Performance Optimization

### 1. Optimize Build

```bash
# Build with analysis
npm run build -- --mode production
```

### 2. Enable Compression

Most hosting platforms enable this automatically.

### 3. Lazy Loading

For future enhancements:
```javascript
const Dashboard = lazy(() => import('./pages/Dashboard'));
```

---

## 🌍 Custom Domain Setup

### For Vercel

1. Go to project settings
2. Add domain
3. Update DNS records:
   - Type: `A`
   - Name: `@`
   - Value: `76.76.21.21`

### For Netlify

1. Go to domain settings
2. Add custom domain
3. Update DNS records:
   - Type: `CNAME`
   - Name: `www`
   - Value: `your-site.netlify.app`

---

## 📱 Testing Deployed App

### Desktop Testing

1. Open in different browsers:
   - Chrome
   - Firefox
   - Safari
   - Edge

2. Test all features:
   - Create project
   - Add tasks
   - Move tasks
   - Add comments
   - Refresh page (data persistence)

### Mobile Testing

1. Open on mobile device
2. Test responsive design
3. Test touch interactions
4. Test in portrait and landscape

### Performance Testing

Use tools:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- Chrome DevTools Lighthouse

---

## 🎯 Deployment Comparison

| Platform | Ease | Speed | Free Tier | Auto Deploy | Custom Domain |
|----------|------|-------|-----------|-------------|---------------|
| Vercel | ⭐⭐⭐⭐⭐ | ⚡⚡⚡ | ✅ Generous | ✅ | ✅ |
| Netlify | ⭐⭐⭐⭐⭐ | ⚡⚡⚡ | ✅ Generous | ✅ | ✅ |
| GitHub Pages | ⭐⭐⭐⭐ | ⚡⚡ | ✅ Limited | ✅ | ✅ |
| Render | ⭐⭐⭐⭐ | ⚡⚡ | ✅ Limited | ✅ | ✅ |
| Firebase | ⭐⭐⭐ | ⚡⚡⚡ | ✅ Good | ❌ | ✅ |

**Recommendation**: Use **Vercel** or **Netlify** for easiest deployment with best features.

---

## 📝 Deployment Commands Quick Reference

```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod

# GitHub Pages
npm run deploy

# Firebase
firebase deploy

# Build only
npm run build

# Preview build locally
npm run preview
```

---

## 🎉 Success!

Once deployed, share your project:

1. **Add to Portfolio**
   - Include live demo link
   - Add GitHub repository link
   - Add screenshots

2. **Share on LinkedIn**
   - Post about your project
   - Tag relevant technologies
   - Include demo link

3. **Add to Resume**
   - List as project
   - Mention technologies used
   - Include live demo URL

---

**Your TaskFlow app is now live and accessible to the world! 🚀**
