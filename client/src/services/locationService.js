import apiClient from './api.js';
import { endpoints } from '../constants/api.js';

export const locationService = {
  // Get all locations with optional filters
  getAll: async (params = {}) => {
    try {
      const response = await apiClient.get(endpoints.locations, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get location by ID
  getById: async (id) => {
    try {
      const response = await apiClient.get(endpoints.locationById(id));
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Search locations
  search: async (query, filters = {}) => {
    try {
      const response = await apiClient.get(endpoints.searchLocations, {
        params: { q: query, ...filters }
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get locations by block
  getByBlock: async (blockId) => {
    try {
      const response = await apiClient.get(`${endpoints.locations}?block=${blockId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get locations by floor
  getByFloor: async (floorId) => {
    try {
      const response = await apiClient.get(`${endpoints.locations}?floor=${floorId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get locations by department
  getByDepartment: async (departmentId) => {
    try {
      const response = await apiClient.get(`${endpoints.locations}?department=${departmentId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get locations by type
  getByType: async (type) => {
    try {
      const response = await apiClient.get(`${endpoints.locations}?type=${type}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default locationService;
