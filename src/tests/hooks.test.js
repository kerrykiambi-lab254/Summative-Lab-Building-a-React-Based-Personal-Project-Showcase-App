import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useLocalStorage from '../hooks/useLocalStorage';
import useFetch from '../hooks/useFetch';

describe('Custom Hooks', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('useLocalStorage', () => {
    it('should persist value to localStorage', () => {
      const { result } = renderHook(() => useLocalStorage('theme', 'light'));
      
      act(() => {
        result.current[1]('dark');
      });

      expect(result.current[0]).toBe('dark');
      expect(localStorage.getItem('theme')).toBe('"dark"');
    });

    it('should retrieve initial value from localStorage', () => {
      localStorage.setItem('saved', JSON.stringify('value'));
      const { result } = renderHook(() => useLocalStorage('saved', 'default'));
      
      expect(result.current[0]).toBe('value');
    });

    it('should use initial value if localStorage is empty', () => {
      const { result } = renderHook(() => useLocalStorage('newkey', 'initial'));
      expect(result.current[0]).toBe('initial');
    });

    it('should handle function updates', () => {
      const { result } = renderHook(() => useLocalStorage('counter', 0));
      
      act(() => {
        result.current[1]((prev) => prev + 1);
      });

      expect(result.current[0]).toBe(1);
    });

    it('should persist objects to localStorage', () => {
      const { result } = renderHook(() => useLocalStorage('user', {}));
      const user = { name: 'John', age: 30 };
      
      act(() => {
        result.current[1](user);
      });

      expect(result.current[0]).toEqual(user);
      expect(JSON.parse(localStorage.getItem('user'))).toEqual(user);
    });
  });

  describe('useFetch', () => {
    it('should initialize with loading state', async () => {
      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ data: 'test' }),
        })
      );

      const { result } = renderHook(() => useFetch('https://api.example.com'));
      
      expect(result.current.loading).toBe(true);
      
      // Wait for the fetch to complete
      await new Promise((resolve) => setTimeout(resolve, 100));
    });

    it('should handle fetch errors', async () => {
      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: false,
          json: () => Promise.resolve({ error: 'Not found' }),
        })
      );

      const { result } = renderHook(() => useFetch('https://api.example.com'));
      
      // Wait for the fetch to complete
      await new Promise((resolve) => setTimeout(resolve, 100));
      
      expect(result.current.error).toBeTruthy();
      expect(result.current.loading).toBe(false);
    });
  });
});
