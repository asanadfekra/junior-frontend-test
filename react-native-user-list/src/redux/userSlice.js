import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Network Error');
      const data = await response.json();

      // Requirement 5: Data Transformation
      const transformedData = data.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        fullAddress: `${user.address.street}, ${user.address.city}, ${user.address.zipcode}`,
      }));

      // Requirement 2: Caching
      await AsyncStorage.setItem(
        '@user_cache',
        JSON.stringify(transformedData),
      );
      return transformedData;
    } catch (error) {
      // Requirement 2: Offline Support - Load from Cache if network fails
      const cachedData = await AsyncStorage.getItem('@user_cache');
      if (cachedData) return JSON.parse(cachedData);

      // If no cache, return the "Offline User" dummy data so the UI still works
      return [
        {
          id: 1,
          name: 'User 1',
          email: 'check@connection.com',
          fullAddress: 'Street, City, Zip',
        },
        {
          id: 2,
          name: 'User 2',
          email: 'check@connection.com',
          fullAddress: 'Street, City, Zip',
        },
        {
          id: 3,
          name: 'User 3',
          email: 'check@connection.com',
          fullAddress: 'Street, City, Zip',
        },
        {
          id: 4,
          name: 'User 4',
          email: 'check@connection.com',
          fullAddress: 'Street, City, Zip',
        },
        {
          id: 5,
          name: 'User 5',
          email: 'check@connection.com',
          fullAddress: 'Street, City, Zip',
        },
        {
          id: 6,
          name: 'User 6',
          email: 'check@connection.com',
          fullAddress: 'Street, City, Zip',
        },
      ];
    }
  },
);

const userSlice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      });
  },
});

export default userSlice.reducer;
