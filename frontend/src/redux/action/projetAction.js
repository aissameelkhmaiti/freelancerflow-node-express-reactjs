// src/actions/projectActions.js
import axios from 'axios';
import {
  getProjectsStart,
  getProjectsSuccess,
  getProjectsFailure,
  addProjectSuccess,
  addProjectFailure,
  updateProjectSuccess,
  updateProjectFailure,
  deleteProjectSuccess,
  deleteProjectFailure,
} from '../reducer/projetReducer';

const API_BASE_URL = 'http://localhost:5000/api/project';

// Get all projects
export const fetchProjects = () => async (dispatch) => {
  try {
    dispatch(getProjectsStart());
    const res = await axios.get(API_BASE_URL);
    dispatch(getProjectsSuccess(res.data));
  } catch (error) {
    dispatch(getProjectsFailure(error.response?.data?.message || error.message));
  }
};

// Add a project
export const addProject = (projectData) => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.post(API_BASE_URL, projectData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(addProjectSuccess(res.data));
    return 'success';
  } catch (error) {
    dispatch(addProjectFailure(error.response?.data?.message || error.message));
  }
};

// Update a project
export const updateProject = (projectId, updatedData) => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.put(`${API_BASE_URL}/${projectId}`, updatedData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(updateProjectSuccess(res.data));
    return 'success';
  } catch (error) {
    dispatch(updateProjectFailure(error.response?.data?.message || error.message));
  }
};

// Delete a project
export const deleteProject = (projectId) => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    await axios.delete(`${API_BASE_URL}/${projectId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(deleteProjectSuccess(projectId));
    return 'success';
  } catch (error) {
    dispatch(deleteProjectFailure(error.response?.data?.message || error.message));
  }
};
