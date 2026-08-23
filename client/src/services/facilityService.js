import apiClient from './api.js';
import { endpoints } from '../constants/api.js';

export const facilityService = {
  getAll: async (params = {}) => {
    try {
      const response = await apiClient.get(endpoints.facilities, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await apiClient.get(endpoints.facilityById(id));
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getByType: async (type) => {
    try {
      const response = await apiClient.get(`${endpoints.facilities}?type=${type}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default facilityService;
