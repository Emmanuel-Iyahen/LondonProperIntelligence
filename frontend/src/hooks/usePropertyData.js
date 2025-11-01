import { useState } from 'react';
import axios from 'axios';

export const usePropertyData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const predictPrice = async (propertyData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post('/api/predict', propertyData);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error || 'Prediction failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { predictPrice, loading, error };
};