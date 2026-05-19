import { createContext, useState, useEffect } from 'react';

// Create context to share data across components
export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // State for storing all projects
  const [projects, setProjects] = useState([]);
  // State for storing all tasks
  const [tasks, setTasks] = useState([]);
  // State for currently selected project
  const [selectedProject, setSelectedProject] = useState(null);

  // Load data from localStorage when app starts
  useEffect(() => {
    const savedProjects = localStorage.getItem('projects');
    const savedTasks = localStorage.getItem('tasks');

    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save projects to localStorage whenever they change
  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem('projects', JSON.stringify(projects));
    }
  }, [projects]);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  // Function to add a new project
  const addProject = (project) => {
    const newProject = {
      id: Date.now(), // Simple ID generation using timestamp
      ...project,
      createdAt: new Date().toISOString(),
    };
    setProjects([...projects, newProject]);
  };

  // Function to delete a project
  const deleteProject = (projectId) => {
    setProjects(projects.filter((p) => p.id !== projectId));
    // Also delete all tasks related to this project
    setTasks(tasks.filter((t) => t.projectId !== projectId));
    if (selectedProject?.id === projectId) {
      setSelectedProject(null);
    }
  };

  // Function to add a new task
  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      ...task,
      status: 'todo', // Default status
      comments: [], // Empty comments array
      createdAt: new Date().toISOString(),
    };
    setTasks([...tasks, newTask]);
  };

  // Function to update a task
  const updateTask = (taskId, updatedData) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, ...updatedData } : task
      )
    );
  };

  // Function to delete a task
  const deleteTask = (taskId) => {
    setTasks(tasks.filter((t) => t.id !== taskId));
  };

  // Function to add comment to a task
  const addComment = (taskId, comment) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              comments: [
                ...task.comments,
                {
                  id: Date.now(),
                  text: comment,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : task
      )
    );
  };

  // Function to move task to different status
  const moveTask = (taskId, newStatus) => {
    updateTask(taskId, { status: newStatus });
  };

  // Provide all state and functions to child components
  return (
    <AppContext.Provider
      value={{
        projects,
        tasks,
        selectedProject,
        setSelectedProject,
        addProject,
        deleteProject,
        addTask,
        updateTask,
        deleteTask,
        addComment,
        moveTask,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
