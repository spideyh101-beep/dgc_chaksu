import { useState, useEffect } from 'react';
import locationService from '../services/locationService.js';

export const useLocations = (initialFilters = {}) => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLocations = async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await locationService.getAll(filters);
      setLocations(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch locations');
      setLocations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocations(initialFilters);
  }, []);

  return { locations, loading, error, refetch: fetchLocations };
};

export default useLocations;
