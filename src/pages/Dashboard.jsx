import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import ProjectCard from '../components/ProjectCard';

// Dashboard page - shows all projects
const Dashboard = () => {
  const { projects, setSelectedProject } = useContext(AppContext);

  // Handle project card click
  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome to TaskFlow
          </h2>
          <p className="text-gray-600">
            Manage your projects and tasks efficiently
          </p>
        </div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
              <svg
                className="w-24 h-24 mx-auto text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No Projects Yet
              </h3>
              <p className="text-gray-600 mb-4">
                Create your first project using the sidebar to get started!
              </p>
              <div className="text-left bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800 font-medium mb-2">
                  Quick Start Guide:
                </p>
                <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
                  <li>Click "New Project" in the sidebar</li>
                  <li>Enter project name and description</li>
                  <li>Click on the project to open it</li>
                  <li>Start adding tasks!</li>
                </ol>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => handleProjectClick(project)}
              />
            ))}
          </div>
        )}

        {/* Stats Section */}
        {projects.length > 0 && (
          <div className="mt-12 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Quick Stats
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-blue-600 text-sm font-medium">
                  Total Projects
                </p>
                <p className="text-3xl font-bold text-blue-800">
                  {projects.length}
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-green-600 text-sm font-medium">
                  Active Projects
                </p>
                <p className="text-3xl font-bold text-green-800">
                  {projects.length}
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p className="text-purple-600 text-sm font-medium">
                  Latest Project
                </p>
                <p className="text-lg font-bold text-purple-800 truncate">
                  {projects[projects.length - 1]?.name || 'N/A'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
