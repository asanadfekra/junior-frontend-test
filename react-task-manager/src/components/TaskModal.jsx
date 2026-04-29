import React, { useEffect, useState } from 'react';

const TaskModal = ({ isOpen, onClose, onSubmit, initialData, editingId }) => {
  const [formData, setFormData] = useState({ title: '', priority: 'Low' });

  // Sync state with incoming data
  useEffect(() => {
    if (isOpen) {
      setFormData(initialData || { title: '', priority: 'Low' });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center p-4 z-[100]">
      <div className="bg-white w-full max-w-sm rounded-xl shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5" >
          <h2 className="font-bold text-slate-800">{editingId ? 'Update Task' : 'New Task'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-lg">×</button>
        </div>
        
        {/* Task Form */}
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="p-5">
          <div className="mb-4">
            <label className="block text-xs font-bold text-slate-500 mb-4 uppercase">Task Name</label>
            <input
              autoFocus
              required
              placeholder="What needs to be done?"
              className="w-full px-3 py-2 border rounded-lg focus:border-indigo-500 outline-none transition-colors"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          
          {/* Priority Selection */}
          <div className="mb-10">
            <label className="block text-xs font-bold text-slate-500 mb-4 uppercase">Set Priority</label>
            <div className="grid grid-cols-3 gap-2">
              {['High', 'Medium', 'Low'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority: p })}
                  className={`py-2 rounded-md text-xs font-bold border transition-all ${
                    formData.priority === p 
                      ? 'bg-indigo-600 border-indigo-600 text-white' 
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors">
            {editingId ? 'Save Changes' : 'Add Task'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;