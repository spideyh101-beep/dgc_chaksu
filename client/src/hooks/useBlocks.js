import { useState, useEffect } from 'react';
import blockService from '../services/blockService.js';

export const useBlocks = () => {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBlocks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await blockService.getAll();
      setBlocks(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch blocks');
      setBlocks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlocks();
  }, []);

  return { blocks, loading, error, refetch: fetchBlocks };
};

export default useBlocks;
