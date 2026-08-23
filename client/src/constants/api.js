// API Configuration

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export { API_BASE_URL };

export const endpoints = {
  // Locations
  locations: '/locations',
  locationById: (id) => `/locations/${id}`,
  searchLocations: '/locations/search',
  
  // Blocks
  blocks: '/blocks',
  blockById: (id) => `/blocks/${id}`,
  
  // Floors
  floors: '/floors',
  floorById: (id) => `/floors/${id}`,
  
  // Rooms
  rooms: '/rooms',
  roomById: (id) => `/rooms/${id}`,
  
  // Departments
  departments: '/departments',
  departmentById: (id) => `/departments/${id}`,
  
  // Faculty
  faculty: '/faculty',
  facultyById: (id) => `/faculty/${id}`,
  
  // Facilities
  facilities: '/facilities',
  facilityById: (id) => `/facilities/${id}`,
};

export const getApiUrl = (endpoint) => {
  return `${API_BASE_URL}${endpoint}`;
};

export default {
  API_BASE_URL,
  endpoints,
  getApiUrl,
};
