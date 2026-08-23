import apiClient from './api.js';
import { endpoints } from '../constants/api.js';

export const facultyService = {
  getAll: async (params = {}) => {
    try {
      const response = await apiClient.get(endpoints.faculty, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await apiClient.get(endpoints.facultyById(id));
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  search: async (query) => {
    try {
      const response = await apiClient.get(`${endpoints.faculty}?search=${query}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default facultyService;
