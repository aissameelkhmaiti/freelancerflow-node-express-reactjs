// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './reducer/authReducer';
import project from './reducer/projetReducer';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    projects: project,
  },
});

export default store;
