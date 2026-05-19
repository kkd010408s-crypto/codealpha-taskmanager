import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import TaskCard from '../components/TaskCard';
import AddTaskModal from '../components/AddTaskModal';

// ProjectBoard page - shows tasks in columns (Todo, In Progress, Done)
const ProjectBoard = () => {
  const { selectedProject, tasks, setSelectedProject } = useContext(AppContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter tasks by project and status
  const getTasksByStatus = (status) => {
    return tasks.filter(
      (task) =>
        task.projectId === selectedProject?.id && task.status === status
    );
  };

  const todoTasks = getTasksByStatus('todo');
  const inProgressTasks = getTasksByStatus('inprogress');
  const doneTasks = getTasksByStatus('done');

  // If no project selected, show message
  if (!selectedProject) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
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
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            No Project Selected
          </h3>
          <p className="text-gray-600">
            Please select a project from the sidebar to view tasks
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-6">
        {/* Project Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-blue-600 hover:text-blue-800 mb-2 flex items-center text-sm"
              >
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Dashboard
              </button>
              <h2 className="text-2xl font-bold text-gray-800">
                {selectedProject.name}
              </h2>
              {selectedProject.description && (
                <p className="text-gray-600 mt-1">
                  {selectedProject.description}
                </p>
              )}
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Task
            </button>
          </div>

          {/* Task Summary */}
          <div className="flex gap-4 mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-gray-400 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">
                To Do: <strong>{todoTasks.length}</strong>
              </span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 bg-blue-400 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">
                In Progress: <strong>{inProgressTasks.length}</strong>
              </span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 bg-green-400 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">
                Done: <strong>{doneTasks.length}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Task Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* TODO Column */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center mb-4 pb-3 border-b-2 border-gray-300">
              <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
              <h3 className="font-semibold text-gray-800">
                To Do ({todoTasks.length})
              </h3>
            </div>
            <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto">
              {todoTasks.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-8">
                  No tasks in To Do
                </p>
              ) : (
                todoTasks.map((task) => <TaskCard key={task.id} task={task} />)
              )}
            </div>
          </div>

          {/* IN PROGRESS Column */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center mb-4 pb-3 border-b-2 border-blue-400">
              <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
              <h3 className="font-semibold text-gray-800">
                In Progress ({inProgressTasks.length})
              </h3>
            </div>
            <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto">
              {inProgressTasks.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-8">
                  No tasks in progress
                </p>
              ) : (
                inProgressTasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))
              )}
            </div>
          </div>

          {/* DONE Column */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center mb-4 pb-3 border-b-2 border-green-400">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
              <h3 className="font-semibold text-gray-800">
                Done ({doneTasks.length})
              </h3>
            </div>
            <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto">
              {doneTasks.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-8">
                  No completed tasks
                </p>
              ) : (
                doneTasks.map((task) => <TaskCard key={task.id} task={task} />)
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projectId={selectedProject.id}
      />
    </div>
  );
};

export default ProjectBoard;
