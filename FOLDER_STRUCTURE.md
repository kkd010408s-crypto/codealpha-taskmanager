# 📁 Project Folder Structure

Complete explanation of the TaskFlow project structure and what each file does.

## 🌳 Directory Tree

```
project-management-tool/
│
├── 📁 public/                      # Static assets
│   ├── favicon.svg                 # Browser tab icon
│   └── icons.svg                   # SVG icons sprite
│
├── 📁 src/                         # Source code
│   │
│   ├── 📁 components/              # Reusable UI components
│   │   ├── Navbar.jsx              # Top navigation bar
│   │   ├── Sidebar.jsx             # Left sidebar with projects
│   │   ├── ProjectCard.jsx         # Project display card
│   │   ├── TaskCard.jsx            # Task display card
│   │   └── AddTaskModal.jsx        # Modal for adding tasks
│   │
│   ├── 📁 context/                 # State management
│   │   └── AppContext.jsx          # Global state using Context API
│   │
│   ├── 📁 pages/                   # Main page components
│   │   ├── Dashboard.jsx           # Home page with projects
│   │   └── ProjectBoard.jsx        # Task board with columns
│   │
│   ├── 📁 assets/                  # Images and media
│   │   ├── hero.png                # Hero image
│   │   ├── react.svg               # React logo
│   │   └── vite.svg                # Vite logo
│   │
│   ├── App.jsx                     # Main App component
│   ├── App.css                     # Custom CSS styles
│   ├── index.css                   # Tailwind imports & global styles
│   └── main.jsx                    # Entry point
│
├── 📁 node_modules/                # Dependencies (auto-generated)
│
├── .gitignore                      # Git ignore rules
├── eslint.config.js                # ESLint configuration
├── index.html                      # HTML entry point
├── package.json                    # Project dependencies & scripts
├── package-lock.json               # Locked dependency versions
├── postcss.config.js               # PostCSS configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── vite.config.js                  # Vite build configuration
├── README.md                       # Project documentation
├── SETUP_GUIDE.md                  # Setup instructions
└── FOLDER_STRUCTURE.md             # This file
```

## 📄 File Descriptions

### Root Level Files

#### `package.json`
```json
{
  "name": "project-management-tool",
  "scripts": {
    "dev": "vite",           // Start development server
    "build": "vite build",   // Build for production
    "preview": "vite preview" // Preview production build
  },
  "dependencies": {
    "react": "^19.2.6",      // React library
    "react-dom": "^19.2.6"   // React DOM renderer
  },
  "devDependencies": {
    "vite": "^8.0.12",       // Build tool
    "tailwindcss": "...",    // CSS framework
    // ... other dev dependencies
  }
}
```

**Purpose**: Defines project metadata, dependencies, and npm scripts.

#### `vite.config.js`
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

**Purpose**: Configures Vite build tool and React plugin.

#### `tailwind.config.js`
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**Purpose**: Configures Tailwind CSS, specifies which files to scan for classes.

#### `postcss.config.js`
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

**Purpose**: Configures PostCSS to process Tailwind CSS and add vendor prefixes.

#### `index.html`
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TaskFlow - Project Management</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**Purpose**: HTML entry point, loads the React app.

#### `.gitignore`
```
node_modules
dist
.env
```

**Purpose**: Tells Git which files/folders to ignore.

---

### Source Files (`src/`)

#### `main.jsx` - Entry Point
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**Purpose**: 
- Mounts React app to DOM
- Imports global styles
- Wraps app in StrictMode for development checks

#### `App.jsx` - Main Component
```javascript
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ProjectBoard from './pages/ProjectBoard';

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
```

**Purpose**:
- Main application component
- Wraps app with Context Provider
- Manages layout structure
- Routes between Dashboard and ProjectBoard

#### `index.css` - Global Styles
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom scrollbar styles */
/* Custom animations */
```

**Purpose**:
- Imports Tailwind CSS directives
- Defines global styles
- Custom animations and scrollbar styles

---

### Context (`src/context/`)

#### `AppContext.jsx` - State Management
```javascript
export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  
  // Functions for managing state
  const addProject = (project) => { ... }
  const addTask = (task) => { ... }
  const updateTask = (taskId, data) => { ... }
  // ... more functions
  
  return (
    <AppContext.Provider value={{ ... }}>
      {children}
    </AppContext.Provider>
  );
};
```

**Purpose**:
- Creates React Context for global state
- Manages projects, tasks, and selected project
- Provides functions to manipulate state
- Handles localStorage save/load
- Makes state available to all components

**Key Features**:
- ✅ Automatic localStorage persistence
- ✅ CRUD operations for projects and tasks
- ✅ Comment management
- ✅ Task status updates

---

### Components (`src/components/`)

#### `Navbar.jsx` - Top Navigation
```javascript
const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600">
      <h1>TaskFlow</h1>
    </nav>
  );
};
```

**Purpose**:
- Displays app branding
- Shows app title and logo
- Consistent header across all pages

**Features**:
- Gradient background
- Responsive design
- Icon with SVG

#### `Sidebar.jsx` - Project List
```javascript
const Sidebar = () => {
  const { projects, selectedProject, setSelectedProject } = useContext(AppContext);
  
  return (
    <div className="w-64 bg-gray-50">
      <button>+ New Project</button>
      {/* Project list */}
      {/* Add project form */}
    </div>
  );
};
```

**Purpose**:
- Shows list of all projects
- Allows creating new projects
- Highlights selected project
- Allows deleting projects

**Features**:
- ✅ Create project form
- ✅ Project selection
- ✅ Delete confirmation
- ✅ Scrollable list

#### `ProjectCard.jsx` - Project Display
```javascript
const ProjectCard = ({ project, onClick }) => {
  return (
    <div onClick={onClick} className="bg-white rounded-lg shadow-md">
      <h3>{project.name}</h3>
      <p>{project.description}</p>
    </div>
  );
};
```

**Purpose**:
- Displays project information
- Shows project name and description
- Clickable to open project board

**Features**:
- ✅ Hover effects
- ✅ Creation date display
- ✅ Responsive card design

#### `TaskCard.jsx` - Task Display
```javascript
const TaskCard = ({ task }) => {
  const { updateTask, deleteTask, addComment, moveTask } = useContext(AppContext);
  
  return (
    <div className="bg-white rounded-lg shadow-md">
      {/* Task header with actions */}
      {/* Priority badge */}
      {/* Description */}
      {/* Move buttons */}
      {/* Comments section */}
    </div>
  );
};
```

**Purpose**:
- Displays task information
- Allows editing task details
- Shows and adds comments
- Moves task between statuses

**Features**:
- ✅ Edit mode toggle
- ✅ Priority color coding
- ✅ Comment system
- ✅ Status movement buttons
- ✅ Delete confirmation
- ✅ Expandable details

#### `AddTaskModal.jsx` - Task Creation
```javascript
const AddTaskModal = ({ isOpen, onClose, projectId }) => {
  const { addTask } = useContext(AppContext);
  
  return isOpen ? (
    <div className="fixed inset-0 bg-black bg-opacity-50">
      <form onSubmit={handleSubmit}>
        {/* Task form fields */}
      </form>
    </div>
  ) : null;
};
```

**Purpose**:
- Modal popup for adding new tasks
- Form with title, description, priority
- Validates and submits task data

**Features**:
- ✅ Overlay background
- ✅ Form validation
- ✅ Close on cancel or submit
- ✅ Fade-in animation

---

### Pages (`src/pages/`)

#### `Dashboard.jsx` - Home Page
```javascript
const Dashboard = () => {
  const { projects, setSelectedProject } = useContext(AppContext);
  
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Welcome header */}
      {/* Projects grid */}
      {/* Stats section */}
    </div>
  );
};
```

**Purpose**:
- Main landing page
- Shows all projects in grid
- Displays project statistics
- Empty state for no projects

**Features**:
- ✅ Responsive grid layout
- ✅ Project cards
- ✅ Quick stats
- ✅ Empty state with instructions

#### `ProjectBoard.jsx` - Task Board
```javascript
const ProjectBoard = () => {
  const { selectedProject, tasks } = useContext(AppContext);
  
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Project header */}
      {/* Three columns: Todo, In Progress, Done */}
      {/* Add task modal */}
    </div>
  );
};
```

**Purpose**:
- Shows tasks in three columns
- Displays selected project details
- Allows adding new tasks
- Shows task counts

**Features**:
- ✅ Three-column layout
- ✅ Back to dashboard button
- ✅ Add task button
- ✅ Task summary counts
- ✅ Scrollable columns
- ✅ Empty state per column

---

## 🔄 Data Flow

```
User Action
    ↓
Component Event Handler
    ↓
Context Function (AppContext)
    ↓
State Update (useState)
    ↓
localStorage Save (useEffect)
    ↓
Re-render Components
    ↓
UI Updates
```

### Example: Adding a Task

1. User clicks "Add Task" button → `ProjectBoard.jsx`
2. Modal opens → `AddTaskModal.jsx`
3. User fills form and submits
4. `addTask()` function called → `AppContext.jsx`
5. New task added to `tasks` state
6. `useEffect` saves to localStorage
7. Components re-render with new task
8. Task appears in "To Do" column

---

## 🎨 Styling Architecture

### Tailwind CSS Classes

```javascript
// Example from TaskCard.jsx
<div className="bg-white rounded-lg shadow-md p-4 mb-3 border border-gray-200 hover:shadow-lg transition-shadow">
```

**Breakdown**:
- `bg-white` - White background
- `rounded-lg` - Large border radius
- `shadow-md` - Medium shadow
- `p-4` - Padding 1rem
- `mb-3` - Margin bottom 0.75rem
- `border border-gray-200` - Gray border
- `hover:shadow-lg` - Larger shadow on hover
- `transition-shadow` - Smooth shadow transition

### Custom Animations

```css
/* index.css */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-in-out;
}
```

---

## 💾 localStorage Structure

### Stored Data Format

```javascript
// localStorage.getItem('projects')
[
  {
    id: 1234567890,
    name: "Project Name",
    description: "Project description",
    createdAt: "2026-05-19T04:30:00.000Z"
  }
]

// localStorage.getItem('tasks')
[
  {
    id: 1234567891,
    projectId: 1234567890,
    title: "Task Title",
    description: "Task description",
    priority: "high",
    status: "todo",
    comments: [
      {
        id: 1234567892,
        text: "Comment text",
        createdAt: "2026-05-19T04:35:00.000Z"
      }
    ],
    createdAt: "2026-05-19T04:31:00.000Z"
  }
]
```

---

## 🚀 Build Process

### Development Mode (`npm run dev`)
1. Vite starts dev server
2. Hot Module Replacement (HMR) enabled
3. Tailwind processes CSS
4. React components render
5. Changes auto-reload

### Production Build (`npm run build`)
1. Vite bundles all files
2. Tailwind purges unused CSS
3. JavaScript minified
4. Assets optimized
5. Output to `dist/` folder

---

## 📊 Component Hierarchy

```
App (AppProvider)
├── Navbar
└── Layout
    ├── Sidebar
    └── Main Content
        ├── Dashboard (if no project selected)
        │   └── ProjectCard (multiple)
        └── ProjectBoard (if project selected)
            ├── TaskCard (multiple)
            └── AddTaskModal
```

---

## 🎯 Key Concepts Used

1. **React Hooks**
   - `useState` - Component state
   - `useEffect` - Side effects (localStorage)
   - `useContext` - Access global state

2. **Context API**
   - Global state management
   - Avoid prop drilling
   - Share data across components

3. **localStorage**
   - Browser storage API
   - Persist data between sessions
   - JSON serialization

4. **Tailwind CSS**
   - Utility-first CSS
   - Responsive design
   - No custom CSS files needed

5. **Component Composition**
   - Reusable components
   - Props for customization
   - Single responsibility

---

This structure keeps the code organized, maintainable, and easy to understand for a beginner-level project!
