# TaskFlow - Project Management Tool

A beginner-friendly project management web application similar to Trello, built with React, Vite, and Tailwind CSS. This project uses localStorage for data persistence without any backend or database.

## 🎯 Project Overview

TaskFlow is a simple yet functional project management tool designed as a fresher-level internship project. It allows users to:

- Create and manage multiple projects
- Add, edit, and delete tasks
- Move tasks between status columns (To Do, In Progress, Done)
- Add comments to tasks
- Set task priorities (Low, Medium, High)
- All data is saved automatically using localStorage

## 🚀 Features

### ✅ Implemented Features

1. **Project Management**
   - Create new projects with name and description
   - View all projects on dashboard
   - Delete projects
   - Select project to view its tasks

2. **Task Management**
   - Add tasks with title, description, and priority
   - Edit task details
   - Delete tasks
   - View task details

3. **Task Status Columns**
   - **To Do** - Tasks that need to be started
   - **In Progress** - Tasks currently being worked on
   - **Done** - Completed tasks

4. **Task Movement**
   - Move tasks between columns using buttons
   - Simple and intuitive interface

5. **Comments System**
   - Add comments to any task
   - View all comments with timestamps
   - Comments are saved with each task

6. **Data Persistence**
   - All data saved to localStorage
   - Automatic loading on page refresh
   - No backend required

## 📁 Project Structure

```
project-management-tool/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── Sidebar.jsx         # Left sidebar with projects list
│   │   ├── ProjectCard.jsx     # Project card component
│   │   ├── TaskCard.jsx        # Task card with all features
│   │   └── AddTaskModal.jsx    # Modal for adding new tasks
│   ├── context/
│   │   └── AppContext.jsx      # Context API for state management
│   ├── pages/
│   │   ├── Dashboard.jsx       # Main dashboard page
│   │   └── ProjectBoard.jsx    # Project board with task columns
│   ├── App.jsx                 # Main App component
│   ├── App.css                 # Custom CSS styles
│   ├── index.css               # Tailwind CSS imports
│   └── main.jsx                # Entry point
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🛠️ Technologies Used

- **React** (v19.2.6) - UI library
- **Vite** (v8.0.12) - Build tool and dev server
- **Tailwind CSS** (v3.x) - Utility-first CSS framework
- **Context API** - State management
- **localStorage** - Data persistence

## 📦 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Step 1: Clone or Download the Project

```bash
# If using Git
git clone <your-repo-url>
cd project-management-tool

# Or download and extract the ZIP file
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- react
- react-dom
- vite
- tailwindcss
- postcss
- autoprefixer
- eslint and related plugins

### Step 3: Run Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Step 4: Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Step 5: Preview Production Build

```bash
npm run preview
```

## 🎮 How to Use

### Creating a Project

1. Click the **"+ New Project"** button in the sidebar
2. Enter project name and description (optional)
3. Click **"Add"**
4. Your project will appear in the sidebar

### Adding Tasks

1. Select a project from the sidebar
2. Click the **"+ Add Task"** button
3. Fill in:
   - Task title (required)
   - Description (optional)
   - Priority (Low/Medium/High)
4. Click **"Add Task"**

### Managing Tasks

- **Edit Task**: Click the edit icon (pencil) on any task card
- **Delete Task**: Click the delete icon (trash) on any task card
- **View Details**: Click the eye icon to see comments
- **Move Task**: Use the status buttons at the bottom of each task card
  - "← To Do" - Move to To Do column
  - "→ In Progress" - Move to In Progress column
  - "→ Done" - Move to Done column

### Adding Comments

1. Click the eye icon on a task card to view details
2. Type your comment in the input field
3. Click **"Add"**
4. Comments appear with timestamps

## 🌐 Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (optional)
   ```bash
   npm install -g vercel
   ```

2. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

3. **Deploy via Vercel Website**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

4. **Or Deploy via CLI**
   ```bash
   vercel
   ```

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify Website**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect your GitHub repository

3. **Or use Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

## 📝 Code Explanation (For Interview)

### Context API Usage

We use React Context API to manage global state:

```javascript
// AppContext.jsx provides:
- projects: Array of all projects
- tasks: Array of all tasks
- selectedProject: Currently selected project
- Functions: addProject, deleteProject, addTask, updateTask, etc.
```

### localStorage Implementation

Data is automatically saved and loaded:

```javascript
// Save to localStorage
useEffect(() => {
  localStorage.setItem('projects', JSON.stringify(projects));
}, [projects]);

// Load from localStorage
useEffect(() => {
  const saved = localStorage.getItem('projects');
  if (saved) setProjects(JSON.parse(saved));
}, []);
```

### Component Structure

- **Navbar**: Simple header with branding
- **Sidebar**: Shows projects list and add project form
- **Dashboard**: Grid of project cards
- **ProjectBoard**: Three columns for task statuses
- **TaskCard**: Individual task with all actions
- **AddTaskModal**: Popup form for adding tasks

## 🎨 Styling

- Uses **Tailwind CSS** utility classes
- Responsive design (mobile, tablet, desktop)
- Simple animations using CSS
- Clean and modern UI
- Color-coded priorities and statuses

## 🔧 Customization

### Change Colors

Edit `tailwind.config.js` to customize colors:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

### Add New Features

1. Add function in `AppContext.jsx`
2. Create or update component
3. Use the function via `useContext(AppContext)`

## 🐛 Troubleshooting

### Issue: Tailwind styles not working

**Solution**: Make sure `tailwind.config.js` and `postcss.config.js` are properly configured and restart dev server.

### Issue: Data not persisting

**Solution**: Check browser's localStorage in DevTools (Application tab). Clear localStorage and try again.

### Issue: Build errors

**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again.

## 📚 Learning Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## 🎓 Interview Tips

When presenting this project:

1. **Explain the architecture**: Context API for state, localStorage for persistence
2. **Demonstrate features**: Show creating projects, adding tasks, moving tasks
3. **Discuss challenges**: Explain how you handled state management
4. **Show code quality**: Point out clean component structure and comments
5. **Mention improvements**: Discuss what you'd add next (drag-and-drop, user auth, etc.)

## 🚀 Future Enhancements (Not Implemented)

- Drag and drop functionality
- Task due dates and reminders
- Task assignment to team members
- File attachments
- Search and filter tasks
- Dark mode
- Export projects to PDF
- Backend integration
- User authentication

## 📄 License

This is a learning project. Feel free to use and modify as needed.

## 👨‍💻 Author

Created as a beginner-friendly internship project to demonstrate:
- React fundamentals
- State management
- Component architecture
- Responsive design
- localStorage usage

---

**Note**: This is a frontend-only application. All data is stored in the browser's localStorage and will be lost if you clear browser data.
