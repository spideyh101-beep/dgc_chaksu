import { useState, useEffect } from 'react';
import facilityService from '../services/facilityService.js';

export const useFacilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFacilities = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await facilityService.getAll();
      setFacilities(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch facilities');
      setFacilities([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  return { facilities, loading, error, refetch: fetchFacilities };
};

export default useFacilities;
