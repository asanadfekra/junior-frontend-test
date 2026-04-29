import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/user';

const STORAGE_KEY = 'cached_users';

export const saveUsersToStorage = async (users: User[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Caching is best-effort, don't crash on write failures
    console.warn('Failed to cache users');
  }
};

export const loadUsersFromStorage = async (): Promise<User[] | null> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    console.warn('Failed to load cached users');
    return null;
  }
};
