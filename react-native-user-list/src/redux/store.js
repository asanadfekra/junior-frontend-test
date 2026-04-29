import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';

// Configured store with our user reducer
export const store = configureStore({
  reducer: {
    users: userReducer,
  },
});