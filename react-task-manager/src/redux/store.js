import { configureStore } from '@reduxjs/toolkit';
import { localStorageMiddleware } from './localStorageMiddleware';
import taskReducer from './taskSlice';
export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(localStorageMiddleware),
});
