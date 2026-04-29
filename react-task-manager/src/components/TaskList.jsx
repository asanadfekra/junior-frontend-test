import React from 'react';

const TaskList = ({
  filteredTasks,
  dispatch,
  startEdit,
  priorityColor,
  deleteTask,
  toggleTask,
}) => {
  return (
    <div className="space-y-3">
      {filteredTasks.map((task) => (
        <div
          key={task.id}
          className="flex items-center justify-between p-3 border rounded"
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => dispatch(toggleTask(task.id))}
            />

            <div>
              <p
                className={`font-medium ${
                  task.completed ? 'line-through text-gray-400' : ''
                }`}
              >
                {task.title}
              </p>

              <span
                className={`text-white text-xs px-2 py-1 rounded ${priorityColor[task.priority]}`}
              >
                {task.priority}
              </span>
            </div>
          </div>

          {/* Actions Edit / Delete */}
          <div className="flex gap-2">
            <button onClick={() => startEdit(task)} className="text-blue-500">
              Edit
            </button>

            <button
              onClick={() => dispatch(deleteTask(task.id))}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
