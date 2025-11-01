import { useState } from 'react';

export const useGeolocation = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const getCurrentLocation = () => {
    setLoading(true);
    // Implementation for geolocation API
  };

  return { location, loading, getCurrentLocation };
};