/**
 * Debounce Hook
 * Delays updating a value until after a specified delay
 */

import { useState, useEffect } from "react";

/**
 * Hook for debouncing a value
 * @param {*} value - Value to debounce
 * @param {number} delay - Delay in milliseconds (default: 500ms)
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set up the timeout
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Clear timeout if value changes or component unmounts
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
