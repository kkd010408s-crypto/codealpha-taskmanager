import React from 'react';

// ProjectCard component to display project information on dashboard
const ProjectCard = ({ project, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-200 animate-fadeIn"
    >
      {/* Project Icon */}
      <div className="flex items-center justify-between mb-4">
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg p-3">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
            />
          </svg>
        </div>
        <span className="text-xs text-gray-500">
          {new Date(project.createdAt).toLocaleDateString()}
        </span>
      </div>

      {/* Project Name */}
      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        {project.name}
      </h3>

      {/* Project Description */}
      {project.description && (
        <p className="text-gray-600 text-sm line-clamp-2">
          {project.description}
        </p>
      )}

      {/* Click to open indicator */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <span className="text-blue-600 text-sm font-medium">
          Click to open →
        </span>
      </div>
    </div>
  );
};

export default ProjectCard;
