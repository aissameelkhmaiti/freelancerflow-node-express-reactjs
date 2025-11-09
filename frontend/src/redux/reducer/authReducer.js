import { createSlice } from '@reduxjs/toolkit';

const tokenFromStorage = localStorage.getItem('token');

export const authReducer = createSlice({
  name: 'auth',
  initialState: {
    token: tokenFromStorage || null,
    error: null,
    isLoggedIn: !!tokenFromStorage,
    user: null,
  },
  reducers: {
    // Auth
    loginSuccess: (state, action) => {
      state.token = action.payload;
      state.error = null;
      state.isLoggedIn = true;
    },
    loginFailure: (state, action) => {
      state.error = action.payload;
      state.token = null;
      state.isLoggedIn = false;
    },

    // Get user profile
    getUserDataSuccess: (state, action) => {
      state.user = action.payload;
      state.error = null;
    },
    getUserDataFailure: (state, action) => {
      state.error = action.payload;
    },

    // Register user
    addUserSuccess: (state, action) => {
      state.user = action.payload;
      state.error = null;
    },
    addUserFailure: (state, action) => {
      state.error = action.payload;
    },

    // Update user
    updateUserSuccess: (state, action) => {
      state.user = action.payload;
      state.error = null;
    },
    updateUserFailure: (state, action) => {
      state.error = action.payload;
    },

    // Delete user
    deleteUserSuccess: (state) => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      state.error = null;
    },
    deleteUserFailure: (state, action) => {
      state.error = action.payload;
    },

    // Logout (utile aussi)
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isLoggedIn = false;
      state.error = null;
      localStorage.removeItem('token');
    },
  },
});

export const {
  loginSuccess,
  loginFailure,
  getUserDataSuccess,
  getUserDataFailure,
  addUserSuccess,
  addUserFailure,
  updateUserSuccess,
  updateUserFailure,
  deleteUserSuccess,
  deleteUserFailure,
  logout,
} = authReducer.actions;

export default authReducer.reducer;
