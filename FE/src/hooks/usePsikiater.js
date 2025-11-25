import { useState, useEffect } from 'react';
import { psikiaterAPI } from '../services/api';

export const usePsikiater = () => {
  const [psikiater, setPsikiater] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPsikiater = async () => {
    try {
      setLoading(true);
      const response = await psikiaterAPI.getAll();
      setPsikiater(response.data);
      setError(null);
    } catch (err) {
      setError('Gagal memuat data psikiater');
      console.error('Error fetching psikiater:', err);
    } finally {
      setLoading(false);
    }
  };

  const createPsikiater = async (data) => {
    try {
      const response = await psikiaterAPI.create(data);
      await fetchPsikiater(); // Refresh list
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const updatePsikiater = async (id, data) => {
    try {
      const response = await psikiaterAPI.update(id, data);
      await fetchPsikiater(); // Refresh list
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const deletePsikiater = async (id) => {
    try {
      await psikiaterAPI.delete(id);
      await fetchPsikiater(); // Refresh list
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    fetchPsikiater();
  }, []);

  return {
    psikiater,
    loading,
    error,
    fetchPsikiater,
    createPsikiater,
    updatePsikiater,
    deletePsikiater
  };
};