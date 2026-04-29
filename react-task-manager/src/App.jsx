import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, deleteTask, toggleTask, editTask } from './redux/taskSlice';
import TaskModal from './components/TaskModal.jsx';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);
  const [filter, setFilter] = useState('All');

  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  // Task statistics calculation
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  };

  // Modal handlers
  const handleOpenModal = (task = null) => {
    setCurrentTask(task);
    setIsModalOpen(true);
  };

  const handleFormSubmit = (data) => {
    if (currentTask) dispatch(editTask({ id: currentTask.id, ...data }));
    else dispatch(addTask(data));
    setIsModalOpen(false);
  };

  // Filter logic
  const filteredTasks = tasks.filter(t => filter === 'All' || t.priority === filter);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <span className="bg-indigo-600 text-white w-7 h-7 rounded flex items-center justify-center text-sm">T</span>
            TaskFlow
          </h1>
          <button 
            onClick={() => handleOpenModal()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            New Task
          </button>
        </div>
      </nav>
      <main className="max-w-5xl mx-auto p-6">
        {/* Status Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: 'Total', count: stats.total, style: 'border-l-indigo-500' },
            { label: 'Done', count: stats.completed, style: 'border-l-emerald-500' },
            { label: 'To-do', count: stats.pending, style: 'border-l-amber-500' }
          ].map((s) => (
            <div key={s.label} className={`bg-white p-5 rounded-lg border border-slate-200 border-l-4 shadow-sm ${s.style}`}>
              <span className="text-slate-500 text-xs font-semibold uppercase">{s.label}</span>
              <div className="text-2xl font-bold mt-1">{s.count}</div>
            </div>
          ))}
        </div>
        {/* Task List Container */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-700 text-lg">My Tasks</h2>
            {/* Priority Filters */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
              {['All', 'High', 'Medium', 'Low'].map((p) => (
                <button
                  key={p}
                  onClick={() => setFilter(p)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                    filter === p ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'
                  }`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          {/* Render Tasks */}
          <div className="divide-y divide-slate-100">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-4 p-6 transition-colors">
                  <input 
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => dispatch(toggleTask(task.id))}
                    className="w-4 h-4 accent-indigo-600 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <p className={`truncate font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {task.title}
                      </p>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        task.priority === 'High' ? 'bg-red-100 text-red-700' : 
                        task.priority === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => handleOpenModal(task)} className="text-slate-400 hover:text-indigo-600 text-xs font-semibold">Edit</button>
                    <button onClick={() => dispatch(deleteTask(task.id))} className="text-slate-400 hover:text-red-500 text-xs font-semibold">Delete</button>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-16 text-center text-slate-400 text-sm">No tasks found.</p>
            )}
          </div>
        </div>
      </main>
      <TaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={currentTask}
        editingId={currentTask?.id}
      />
    </div>
  );
};

export default App;