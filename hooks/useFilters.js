/**
 * Filters Hook
 * Reusable hook for managing filter state
 */

import { useState, useCallback } from "react";

/**
 * Hook for managing filters
 * @param {Object} initialFilters - Initial filter values
 */
export function useFilters(initialFilters = {}) {
  const [filters, setFilters] = useState(initialFilters);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
  }, []);

  const removeFilter = useCallback((key) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      delete newFilters[key];
      return newFilters;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(initialFilters);
  }, [initialFilters]);

  const hasActiveFilters = Object.keys(filters).some(
    (key) => filters[key] !== undefined && filters[key] !== ""
  );

  return {
    filters,
    updateFilter,
    updateFilters,
    removeFilter,
    clearFilters,
    hasActiveFilters,
    setFilters,
  };
}

export default useFilters;
