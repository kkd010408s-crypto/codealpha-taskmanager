import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

// TaskCard component to display individual task
const TaskCard = ({ task }) => {
  const { updateTask, deleteTask, addComment, moveTask } = useContext(AppContext);
  const [showDetails, setShowDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const [editedPriority, setEditedPriority] = useState(task.priority);
  const [newComment, setNewComment] = useState('');

  // Priority colors
  const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    high: 'bg-red-100 text-red-800 border-red-300',
  };

  // Handle task update
  const handleUpdate = () => {
    updateTask(task.id, {
      title: editedTitle,
      description: editedDescription,
      priority: editedPriority,
    });
    setIsEditing(false);
  };

  // Handle adding comment
  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      addComment(task.id, newComment);
      setNewComment('');
    }
  };

  // Handle moving task to different status
  const handleMoveTask = (newStatus) => {
    moveTask(task.id, newStatus);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-3 border border-gray-200 hover:shadow-lg transition-shadow animate-fadeIn">
      {/* Task Header */}
      <div className="flex justify-between items-start mb-2">
        {isEditing ? (
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ) : (
          <h4 className="font-semibold text-gray-800 flex-1">{task.title}</h4>
        )}

        {/* Action Buttons */}
        <div className="flex gap-1 ml-2">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-blue-600 hover:text-blue-800"
            title="View Details"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
          </button>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-green-600 hover:text-green-800"
            title="Edit Task"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            onClick={() => {
              if (window.confirm('Delete this task?')) {
                deleteTask(task.id);
              }
            }}
            className="text-red-600 hover:text-red-800"
            title="Delete Task"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

      {/* Priority Badge */}
      {isEditing ? (
        <select
          value={editedPriority}
          onChange={(e) => setEditedPriority(e.target.value)}
          className="px-2 py-1 border border-gray-300 rounded text-sm mb-2"
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
      ) : (
        <span
          className={`inline-block px-2 py-1 rounded text-xs font-medium border ${
            priorityColors[task.priority]
          }`}
        >
          {task.priority.toUpperCase()} PRIORITY
        </span>
      )}

      {/* Task Description */}
      {isEditing ? (
        <textarea
          value={editedDescription}
          onChange={(e) => setEditedDescription(e.target.value)}
          className="w-full px-2 py-1 border border-gray-300 rounded mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows="3"
        />
      ) : (
        task.description && (
          <p className="text-gray-600 text-sm mt-2">{task.description}</p>
        )
      )}

      {/* Edit Actions */}
      {isEditing && (
        <div className="flex gap-2 mt-2">
          <button
            onClick={handleUpdate}
            className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
          >
            Save
          </button>
          <button
            onClick={() => {
              setIsEditing(false);
              setEditedTitle(task.title);
              setEditedDescription(task.description);
              setEditedPriority(task.priority);
            }}
            className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Move Task Buttons */}
      <div className="flex gap-2 mt-3 flex-wrap">
        {task.status !== 'todo' && (
          <button
            onClick={() => handleMoveTask('todo')}
            className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs hover:bg-gray-300"
          >
            ← To Do
          </button>
        )}
        {task.status !== 'inprogress' && (
          <button
            onClick={() => handleMoveTask('inprogress')}
            className="px-2 py-1 bg-blue-200 text-blue-700 rounded text-xs hover:bg-blue-300"
          >
            → In Progress
          </button>
        )}
        {task.status !== 'done' && (
          <button
            onClick={() => handleMoveTask('done')}
            className="px-2 py-1 bg-green-200 text-green-700 rounded text-xs hover:bg-green-300"
          >
            → Done
          </button>
        )}
      </div>

      {/* Detailed View */}
      {showDetails && (
        <div className="mt-4 pt-4 border-t border-gray-200 animate-fadeIn">
          {/* Comments Section */}
          <h5 className="font-semibold text-gray-700 mb-2 text-sm">Comments</h5>
          <div className="space-y-2 mb-3 max-h-40 overflow-y-auto">
            {task.comments && task.comments.length > 0 ? (
              task.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-gray-50 p-2 rounded text-sm border border-gray-200"
                >
                  <p className="text-gray-700">{comment.text}</p>
                  <span className="text-xs text-gray-500">
                    {new Date(comment.createdAt).toLocaleString()}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-xs">No comments yet</p>
            )}
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
            >
              Add
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
