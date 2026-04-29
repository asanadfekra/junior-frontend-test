import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, deleteTask, toggleTask, editTask } from '../redux/taskSlice';
import TaskList from './TaskList';
import InputSection from './InputSection';
import FilterTask from './FilterTask';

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
          React Task Manager
        </h1>

        {/* Input Section */}
        <InputSection
          title={title}
          setTitle={setTitle}
          priority={priority}
          setPriority={setPriority}
          handleAddOrUpdate={handleAddOrUpdate}
          editId={editId}
        />

        {/* Filter Tasks */}

        <FilterTask filter={filter} setFilter={setFilter} />

        {/* Task List */}
        <TaskList
          filteredTasks={filteredTasks}
          dispatch={dispatch}
          startEdit={startEdit}
          priorityColor={priorityColor}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      </div>
    </div>
  );
}
