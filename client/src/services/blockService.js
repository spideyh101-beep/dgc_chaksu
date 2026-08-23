import apiClient from './api.js';
import { endpoints } from '../constants/api.js';

export const blockService = {
  getAll: async (params = {}) => {
    try {
      const response = await apiClient.get(endpoints.blocks, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await apiClient.get(endpoints.blockById(id));
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default blockService;
