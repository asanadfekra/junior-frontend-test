// src/redux/taskSlice.js
import { createSlice } from '@reduxjs/toolkit';

// get tasks from localStorage
const savedTasks = localStorage.getItem('tasks') 
  ? JSON.parse(localStorage.getItem('tasks')) 
  : [];

const taskSlice = createSlice({
  name: 'tasks',
  initialState: savedTasks,
  reducers: {
    //// addTask
    addTask: (state, action) => {
      state.push({ id: Date.now(), ...action.payload, completed: false });
      localStorage.setItem('tasks', JSON.stringify(state)); // save in localStorage
    },
    //// deleteTask
    deleteTask: (state, action) => {
      const newState = state.filter(task => task.id !== action.payload);
      localStorage.setItem('tasks', JSON.stringify(newState)); // save in localStorage
      return newState;
    },
    //// toggleTask
    toggleTask: (state, action) => {
      const task = state.find(task => task.id === action.payload);
      if (task) task.completed = !task.completed;
      localStorage.setItem('tasks', JSON.stringify(state)); // save in localStorage
    },
    //// editTask
    editTask: (state, action) => {
      const { id, title, priority } = action.payload;
      const task = state.find(t => t.id === id);
      if (task) {
        task.title = title;
        task.priority = priority;
      }
      localStorage.setItem('tasks', JSON.stringify(state)); // save in localStorage
    }
  }
});

export const { addTask, deleteTask, toggleTask, editTask } = taskSlice.actions;
export default taskSlice.reducer;