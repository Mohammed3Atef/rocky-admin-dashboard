/**
 * Pagination Hook
 * Reusable hook for managing pagination state
 */

import { useState, useCallback } from "react";

/**
 * Hook for managing pagination
 * @param {number} initialPage - Initial page number (default: 1)
 * @param {number} initialPageSize - Initial items per page (default: 10)
 */
export function usePagination(initialPage = 1, initialPageSize = 10) {
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const nextPage = useCallback(() => {
    setPage((prev) => prev + 1);
  }, []);

  const previousPage = useCallback(() => {
    setPage((prev) => Math.max(1, prev - 1));
  }, []);

  const goToPage = useCallback((newPage) => {
    setPage(Math.max(1, newPage));
  }, []);

  const changePageSize = useCallback((newPageSize) => {
    setPageSize(newPageSize);
    setPage(1); // Reset to first page when changing page size
  }, []);

  const reset = useCallback(() => {
    setPage(initialPage);
    setPageSize(initialPageSize);
  }, [initialPage, initialPageSize]);

  return {
    page,
    pageSize,
    nextPage,
    previousPage,
    goToPage,
    changePageSize,
    reset,
    // Utility values
    offset: (page - 1) * pageSize,
    limit: pageSize,
  };
}

export default usePagination;
