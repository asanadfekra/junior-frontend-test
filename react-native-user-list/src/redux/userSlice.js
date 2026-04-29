import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const fetchUsers = createAsyncThunk('users/fetchUsers', async (_, { rejectWithValue }) => {
  try {
    // API Call with timeout and headers to avoid Network Error
    const response = await axios.get(API_URL, {
      timeout: 10000,
      headers: { 
        'Accept': 'application/json' ,
        'Content-Type': 'application/json'}
    });
    
    // Data Transformation (Combining address fields)
    const transformedData = response.data.map(user => ({
      ...user,
      addressString: `${user.address.street}, ${user.address.city}, ${user.address.zipcode}`
    }));

    // Offline support - Save to local storage
    await AsyncStorage.setItem('cached_users', JSON.stringify(transformedData));
    return transformedData;
  } catch (error) {
    // Try to load from cache if network fails
    const cachedData = await AsyncStorage.getItem('cached_users');
    if (cachedData) return JSON.parse(cachedData);
    
    return rejectWithValue(error.message || "Network Error");
  }
});

const userSlice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { 
        state.status = 'loading'; 
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default userSlice.reducer;