import axios from 'axios';

const apiBaseUrl =
  import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:5001/api');

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getTasks = async (params) => {
  const response = await api.get('/tasks', { params });
  return response.data;
};

export const createTask = async (task) => {
  const response = await api.post('/tasks', task);
  return response.data;
};

export const updateTask = async (id, task) => {
  const response = await api.patch(`/tasks/${id}`, task);
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};

export const getApiError = (error) => {
  if (error.response?.data?.errors) {
    return Object.values(error.response.data.errors).join(' ');
  }

  return error.response?.data?.message || error.message || 'Something went wrong.';
};
