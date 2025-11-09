import axios from 'axios';
import {
  loginFailure,
  loginSuccess,
  getUserDataFailure,
  getUserDataSuccess,
  addUserSuccess,
  addUserFailure,
  updateUserSuccess,
  updateUserFailure,
  deleteUserSuccess,
  deleteUserFailure,
} from '../reducer/authReducer';

const API_BASE_URL = 'http://localhost:5000/api/auth';

export const loginUser = (credentials) => async (dispatch) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, credentials);
    if (response) {
      const { token } = response.data;
      localStorage.setItem('token', token);
      dispatch(loginSuccess(token));
      return 'success';
    }
  } catch (error) {
    dispatch(loginFailure(error.response?.data?.message || error.message));
  }
};

export const getUserData = () => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('Token not found');

    const response = await axios.get(`${API_BASE_URL}/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response) {
      dispatch(getUserDataSuccess(response.data));
    }
  } catch (error) {
    dispatch(getUserDataFailure(error.response?.data?.message || error.message));
  }
};

export const addUser = (userData) => async (dispatch) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/register`, userData, {
      headers: {
        'Content-Type': 'multipart/form-data', // important pour FormData
      },
    });

    const { user } = res.data;

    dispatch(addUserSuccess(user)); // si tu veux garder ça

    return 'success';
  } catch (error) {
    console.error('Error while registering user:', error.response?.data || error.message);
    dispatch(addUserFailure(error.response?.data?.message || error.message));
    return 'error';
  }
};

export const updateUser = (userId, userData) => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.put(`${API_BASE_URL}/${userId}`, userData, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res) {
      dispatch(updateUserSuccess(res.data.user));
      return 'success';
    }
  } catch (error) {
    dispatch(updateUserFailure(error.response?.data?.message || error.message));
  }
};

export const deleteUser = (userId) => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.delete(`${API_BASE_URL}/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res) {
      dispatch(deleteUserSuccess(userId));
      return 'success';
    }
  } catch (error) {
    dispatch(deleteUserFailure(error.response?.data?.message || error.message));
  }
};
