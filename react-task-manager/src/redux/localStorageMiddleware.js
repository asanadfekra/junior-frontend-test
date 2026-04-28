export const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  const tasks = store.getState().tasks.tasks;
  localStorage.setItem('tasks', JSON.stringify(tasks));

  return result;
};
