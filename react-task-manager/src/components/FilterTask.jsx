import React from 'react';

const FilterTask = ({ filter, setFilter }) => {
  return (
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
  );
};

export default FilterTask;
