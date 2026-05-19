# ⚡ Quick Start Guide - TaskFlow

Get your TaskFlow project running in 5 minutes!

## 🚀 Super Quick Start (3 Commands)

```bash
# 1. Navigate to project
cd "c:\Users\DNVS Krishna Koushik\OneDrive\Desktop\codealpha task manager\project-management-tool"

# 2. Install dependencies (first time only)
npm install

# 3. Start development server
npm run dev
```

**Open browser**: http://localhost:5173

✅ **Done!** Your app is running!

---

## 📱 First Time Using the App

### Step 1: Create Your First Project (30 seconds)

1. Look at the **left sidebar**
2. Click **"+ New Project"** button
3. Enter:
   - **Name**: "My First Project"
   - **Description**: "Learning TaskFlow" (optional)
4. Click **"Add"**

✅ Your project appears in the sidebar!

### Step 2: Add Your First Task (30 seconds)

1. Click on your project in the sidebar
2. Click **"+ Add Task"** button (top right)
3. Fill in:
   - **Title**: "Complete project setup"
   - **Description**: "Set up and test the application"
   - **Priority**: Select "High"
4. Click **"Add Task"**

✅ Your task appears in the "To Do" column!

### Step 3: Move Task (10 seconds)

1. Find your task in "To Do" column
2. Click **"→ In Progress"** button
3. Watch it move to the "In Progress" column!

✅ Task moved successfully!

### Step 4: Add a Comment (20 seconds)

1. Click the **eye icon** 👁️ on your task
2. Type in comment box: "This is working great!"
3. Click **"Add"**

✅ Comment added with timestamp!

### Step 5: Test Data Persistence (5 seconds)

1. Press **F5** to refresh the page
2. ✅ All your data is still there!

---

## 🎯 All Features at a Glance

### Project Management
- ➕ **Create Project**: Sidebar → "+ New Project"
- 🗑️ **Delete Project**: Click trash icon on project card
- 👁️ **View Project**: Click on project card

### Task Management
- ➕ **Add Task**: "+ Add Task" button
- ✏️ **Edit Task**: Click pencil icon on task
- 🗑️ **Delete Task**: Click trash icon on task
- 👁️ **View Details**: Click eye icon on task

### Task Movement
- **To Do** → Click "→ In Progress" or "→ Done"
- **In Progress** → Click "← To Do" or "→ Done"
- **Done** → Click "← To Do" or "→ In Progress"

### Comments
- 💬 **Add Comment**: Eye icon → Type → "Add"
- 👁️ **View Comments**: Eye icon on task

### Priority Levels
- 🟢 **Low**: Green badge
- 🟡 **Medium**: Yellow badge
- 🔴 **High**: Red badge

---

## 🎨 UI Overview

```
┌─────────────────────────────────────────────────────────┐
│  TaskFlow - Project Management Tool                     │  ← Navbar
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│ Projects │  Dashboard / Project Board                   │
│          │                                              │
│ + New    │  ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│          │  │  To Do   │ │In Progress│ │   Done   │   │
│ Project 1│  │          │ │           │ │          │   │
│ Project 2│  │  Task 1  │ │  Task 2   │ │  Task 3  │   │
│          │  │  Task 4  │ │           │ │          │   │
│          │  └──────────┘ └──────────┘ └──────────┘   │
│          │                                              │
└──────────┴──────────────────────────────────────────────┘
  Sidebar        Main Content Area
```

---

## 💡 Pro Tips

### Tip 1: Keyboard Shortcuts
- **F5**: Refresh page (data persists!)
- **F12**: Open DevTools to see localStorage
- **Ctrl + Click**: Open link in new tab

### Tip 2: Data Storage
- All data saved automatically to **localStorage**
- No backend needed
- Data stays even after closing browser
- Clear data: DevTools → Application → Local Storage → Clear

### Tip 3: Testing Features
1. Create multiple projects
2. Add tasks with different priorities
3. Move tasks between columns
4. Add multiple comments
5. Edit task details
6. Delete and recreate

### Tip 4: Mobile Testing
1. Open DevTools (F12)
2. Click device toggle icon
3. Select mobile device
4. Test responsive design

---

## 🛠️ Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for code issues
npm run lint

# Install new package
npm install package-name

# Update dependencies
npm update
```

---

## 📂 Project Structure (Simplified)

```
project-management-tool/
├── src/
│   ├── components/      # UI components
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TaskCard.jsx
│   │   └── ...
│   ├── pages/          # Main pages
│   │   ├── Dashboard.jsx
│   │   └── ProjectBoard.jsx
│   ├── context/        # State management
│   │   └── AppContext.jsx
│   └── App.jsx         # Main app
├── public/             # Static files
└── package.json        # Dependencies
```

---

## 🎓 For Interview/Demo

### What to Say:

**"I built TaskFlow, a project management tool using React, Vite, and Tailwind CSS."**

### Demo Flow (2 minutes):

1. **Show Dashboard** (10s)
   - "This is the main dashboard showing all projects"

2. **Create Project** (20s)
   - "I can create a new project with name and description"
   - Create one live

3. **Add Task** (20s)
   - "Each project has tasks organized in three columns"
   - Add a task with high priority

4. **Move Task** (15s)
   - "Tasks can be moved between To Do, In Progress, and Done"
   - Move the task

5. **Add Comment** (15s)
   - "Each task can have comments for collaboration"
   - Add a comment

6. **Show Persistence** (20s)
   - "All data is saved to localStorage"
   - Refresh page
   - "See, everything persists!"

7. **Show Code** (20s)
   - Open `AppContext.jsx`
   - "I used Context API for state management"
   - Show localStorage implementation

### Key Points to Mention:

✅ **Technologies**: React, Vite, Tailwind CSS
✅ **Features**: CRUD operations, state management, data persistence
✅ **Architecture**: Component-based, Context API, localStorage
✅ **Responsive**: Works on mobile and desktop
✅ **No Backend**: Pure frontend application

---

## 🐛 Quick Troubleshooting

### Problem: Server won't start
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Problem: Styles not showing
```bash
# Solution: Restart server
# Press Ctrl+C to stop
npm run dev
```

### Problem: Data not saving
- Check browser console (F12)
- Try incognito mode
- Clear localStorage and try again

### Problem: Port already in use
```bash
# Solution: Kill process or use different port
# Edit vite.config.js:
server: { port: 3000 }
```

---

## 📚 Learn More

- **Full Documentation**: See `README.md`
- **Setup Guide**: See `SETUP_GUIDE.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Folder Structure**: See `FOLDER_STRUCTURE.md`

---

## ✅ Quick Checklist

Before demo/interview:

- [ ] App runs without errors
- [ ] Can create projects
- [ ] Can add tasks
- [ ] Can move tasks
- [ ] Can add comments
- [ ] Data persists on refresh
- [ ] Tested on mobile view
- [ ] Code is clean and commented
- [ ] Deployed to hosting platform
- [ ] GitHub repo is public

---

## 🎉 You're Ready!

Your TaskFlow project is:
- ✅ Running locally
- ✅ Fully functional
- ✅ Ready to demo
- ✅ Ready to deploy

**Next Steps:**
1. Test all features thoroughly
2. Deploy to Vercel/Netlify
3. Add to your portfolio
4. Share on LinkedIn

---

**Need help?** Check the other documentation files or review the code comments!

**Happy coding! 🚀**
