// src/reducer/projetReducer.js
import { createSlice } from '@reduxjs/toolkit';

export const projectReducer = createSlice({
  name: 'projects',
  initialState: {
    projects: [],
    error: null,
    loading: false,
  },
  reducers: {
    getProjectsStart: (state) => {
      state.loading = true;
    },
    getProjectsSuccess: (state, action) => {
      state.loading = false;
      state.projects = action.payload;
      state.error = null;
    },
    getProjectsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    addProjectSuccess: (state, action) => {
      state.projects.push(action.payload);
      state.error = null;
    },
    addProjectFailure: (state, action) => {
      state.error = action.payload;
    },
    updateProjectSuccess: (state, action) => {
      const index = state.projects.findIndex(p => p._id === action.payload._id);
      if (index !== -1) {
        state.projects[index] = action.payload;
      }
      state.error = null;
    },
    updateProjectFailure: (state, action) => {
      state.error = action.payload;
    },
    deleteProjectSuccess: (state, action) => {
      state.projects = state.projects.filter(p => p._id !== action.payload);
      state.error = null;
    },
    deleteProjectFailure: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  getProjectsStart,
  getProjectsSuccess,
  getProjectsFailure,
  addProjectSuccess,
  addProjectFailure,
  updateProjectSuccess,
  updateProjectFailure,
  deleteProjectSuccess,
  deleteProjectFailure,
} = projectReducer.actions;

export default projectReducer.reducer;
