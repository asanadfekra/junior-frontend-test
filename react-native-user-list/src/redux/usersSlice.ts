import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { UsersState } from '../types/user';
import { fetchUsersApi } from '../services/usersApi';
import { transformUser } from '../utils/transformUser';
import { saveUsersToStorage, loadUsersFromStorage } from '../storage/usersStorage';

const INITIAL_VISIBLE = 5;

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
  searchQuery: '',
  visibleCount: INITIAL_VISIBLE,
};

// Loads cache first, then tries fresh API data. Falls back to cache on failure.
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    const cached = await loadUsersFromStorage();

    try {
      const apiUsers = await fetchUsersApi();
      const transformed = apiUsers.map(transformUser);
      await saveUsersToStorage(transformed);
      return transformed;
    } catch {
      // API down — serve stale data if we have any
      if (cached && cached.length > 0) {
        return cached;
      }
      return rejectWithValue('Failed to fetch users and no cached data available.');
    }
  }
);

// Loads users from local storage immediately to improve offline startup
export const hydrateCachedUsers = createAsyncThunk(
  'users/hydrateCachedUsers',
  async () => {
    const cached = await loadUsersFromStorage();
    return cached || [];
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.visibleCount = INITIAL_VISIBLE;
    },
    loadMore: (state) => {
      state.visibleCount += 5;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateCachedUsers.fulfilled, (state, action) => {
        if (state.users.length === 0 && action.payload.length > 0) {
          state.users = action.payload;
        }
      })
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Something went wrong.';
      });
  },
});

export const { setSearchQuery, loadMore } = usersSlice.actions;
export default usersSlice.reducer;
