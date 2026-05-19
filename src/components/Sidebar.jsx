import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

// Sidebar component to show projects list
const Sidebar = () => {
  const { projects, selectedProject, setSelectedProject, addProject, deleteProject } = useContext(AppContext);
  const [showAddProject, setShowAddProject] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');

  // Handle adding new project
  const handleAddProject = (e) => {
    e.preventDefault();
    if (projectName.trim()) {
      addProject({
        name: projectName,
        description: projectDescription,
      });
      setProjectName('');
      setProjectDescription('');
      setShowAddProject(false);
    }
  };

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 h-screen overflow-y-auto">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">My Projects</h2>
        <button
          onClick={() => setShowAddProject(!showAddProject)}
          className="mt-3 w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          + New Project
        </button>
      </div>

      {/* Add Project Form */}
      {showAddProject && (
        <div className="p-4 bg-white border-b border-gray-200 animate-fadeIn">
          <form onSubmit={handleAddProject}>
            <input
              type="text"
              placeholder="Project Name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <textarea
              placeholder="Description (optional)"
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows="2"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setShowAddProject(false)}
                className="flex-1 bg-gray-300 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects List */}
      <div className="p-2">
        {projects.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-8">
            No projects yet. Create one to get started!
          </p>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              className={`p-3 mb-2 rounded-lg cursor-pointer transition-all ${
                selectedProject?.id === project.id
                  ? 'bg-blue-100 border-2 border-blue-500'
                  : 'bg-white border border-gray-200 hover:bg-gray-100'
              }`}
              onClick={() => setSelectedProject(project)}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 text-sm">
                    {project.name}
                  </h3>
                  {project.description && (
                    <p className="text-xs text-gray-600 mt-1">
                      {project.description}
                    </p>
                  )}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm('Delete this project and all its tasks?')) {
                      deleteProject(project.id);
                    }
                  }}
                  className="text-red-500 hover:text-red-700 ml-2"
                  title="Delete Project"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;
