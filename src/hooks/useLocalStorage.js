import { useState, useEffect } from 'react';

/**
 * Custom Hook: useLocalStorage
 * 
 * Provides a persistent state management hook that syncs React state with browser's localStorage.
 * Automatically saves state changes and retrieves data on component mount.
 * 
 * @param {string} key - The localStorage key to use
 * @param {*} initialValue - The initial value if no data exists in localStorage
 * @returns {[*, function]} - Array containing [storedValue, setValue] similar to useState
 * 
 * Usage:
 *   const [products, setProducts] = useLocalStorage('products', []);
 */
export const useLocalStorage = (key, initialValue) => {
  // Initialize state from localStorage or use the provided initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  /**
   * Custom setter function that updates both React state and localStorage
   * Supports functional updates like setState (value or function returning value)
   */
  const setValue = (value) => {
    try {
      // Support functional updates like setState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      // Persist to localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
};

export default useLocalStorage;
