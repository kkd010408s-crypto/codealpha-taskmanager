import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ProjectBoard from './pages/ProjectBoard';

// Main App Component
function AppContent() {
  // Get selected project from context
  const { selectedProject } = useContext(AppContext);

  return (
    <div className="flex flex-col h-screen">
      {/* Navbar at the top */}
      <Navbar />

      {/* Main content area with sidebar and page */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar on the left */}
        <Sidebar />

        {/* Main content area */}
        <div className="flex-1 overflow-y-auto">
          {/* Show ProjectBoard if project is selected, otherwise show Dashboard */}
          {selectedProject ? <ProjectBoard /> : <Dashboard />}
        </div>
      </div>
    </div>
  );
}

// Wrap App with Context Provider
function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
