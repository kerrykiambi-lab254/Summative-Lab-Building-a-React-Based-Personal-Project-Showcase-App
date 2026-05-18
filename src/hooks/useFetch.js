import { useState, useEffect } from 'react';

/**
 * Custom Hook: useFetch
 * 
 * Handles asynchronous data fetching with loading and error states.
 * Automatically refetches when the URL changes.
 * Useful for simulated backend API calls (e.g., fetching from mock db.json).
 * 
 * @param {string} url - The API endpoint URL to fetch from
 * @returns {object} - Object containing { data, loading, error }
 * 
 * Usage:
 *   const { data, loading, error } = useFetch('http://localhost:3000/products');
 *   if (loading) return <p>Loading...</p>;
 *   if (error) return <p>Error: {error}</p>;
 *   return <div>{JSON.stringify(data)}</div>;
 */
export const useFetch = (url) => {
  // State for storing fetched data
  const [data, setData] = useState(null);
  // State for tracking loading status
  const [loading, setLoading] = useState(true);
  // State for storing any errors during fetch
  const [error, setError] = useState(null);

  // Effect runs when component mounts or URL changes
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        // Always set loading to false when fetch completes (success or error)
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
