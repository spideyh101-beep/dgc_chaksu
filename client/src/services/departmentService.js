import apiClient from './api.js';
import { endpoints } from '../constants/api.js';

export const departmentService = {
  getAll: async (params = {}) => {
    try {
      const response = await apiClient.get(endpoints.departments, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await apiClient.get(endpoints.departmentById(id));
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default departmentService;
