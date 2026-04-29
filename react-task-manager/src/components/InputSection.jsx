import React from 'react';

const InputSection = ({
  title,
  setTitle,
  priority,
  setPriority,
  handleAddOrUpdate,
  editId,
}) => {
  return (
    <div>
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
    </div>
  );
};

export default InputSection;
