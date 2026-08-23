import { useState, useEffect } from 'react';
import facultyService from '../services/facultyService.js';

export const useFaculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await facultyService.getAll();
      setFaculty(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch faculty');
      setFaculty([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  return { faculty, loading, error, refetch: fetchFaculty };
};

export default useFaculty;
