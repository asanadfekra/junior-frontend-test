import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, deleteTask, toggleTask, editTask } from '../redux/taskSlice';

export default function TaskManager() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks);

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [editId, setEditId] = useState(null);

  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.priority === filter;
  });

  const handleAddOrUpdate = () => {
    if (!title.trim()) return;

    if (editId) {
      dispatch(editTask({ id: editId, title, priority }));
      setEditId(null);
    } else {
      dispatch(addTask({ title, priority }));
    }

    setTitle('');
    setPriority('medium');
  };

  const startEdit = (task) => {
    setTitle(task.title);
    setPriority(task.priority);
    setEditId(task.id);
  };

  const priorityColor = {
    high: 'bg-red-500',
    medium: 'bg-yellow-500',
    low: 'bg-green-500',
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-xl shadow p-6">
        {/* Title */}
        <h1 className="text-3xl text-gray-700 font-semibold  mb-4 text-center">
          Task Manager
        </h1>

        {/* Input Section */}
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 border p-2 rounded"
            placeholder="Enter New tasks ...."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            className="border p-2 rounded"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <button
            onClick={handleAddOrUpdate}
            className="bg-blue-500 text-white px-4 rounded"
          >
            {editId ? 'Update' : 'Add'}
          </button>
        </div>

        {/* Filter Tasks */}
        <div className="flex gap-2 mb-4 justify-center border-b pb-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded ${filter === 'all' ? 'bg-black text-white' : 'bg-gray-200'}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('high')}
            className={`px-3 py-1 rounded ${filter === 'high' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
          >
            High
          </button>
          <button
            onClick={() => setFilter('medium')}
            className={`px-3 py-1 rounded ${filter === 'medium' ? 'bg-yellow-500 text-white' : 'bg-gray-200'}`}
          >
            Medium
          </button>
          <button
            onClick={() => setFilter('low')}
            className={`px-3 py-1 rounded ${filter === 'low' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}
          >
            Low
          </button>
        </div>

        {/* Task List */}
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
                <button
                  onClick={() => startEdit(task)}
                  className="text-blue-500"
                >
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
      </div>
    </div>
  );
}
