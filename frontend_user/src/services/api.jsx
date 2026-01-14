import axios from 'axios';

const API_URL = 'http://localhost:5000/api/users';


export const createUser = async (userData) => {
  try {
    const response = await axios.post(API_URL, userData);
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.message || error.message || 'Failed to create user'
    };
  }
};


export const getUsers = async () => {
  try {
    const response = await axios.get(API_URL);
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.message || error.message || 'Failed to fetch users'
    };
  }
};


export const updateUser = async (id, userData) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, userData);
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.message || error.message || 'Failed to update user'
    };
  }
};


export const deleteUser = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return { error: null };
  } catch (error) {
    return {
      error: error.response?.data?.message || error.message || 'Failed to delete user'
    };
  }
};



