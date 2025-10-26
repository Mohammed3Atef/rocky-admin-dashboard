/**
 * Category API Hooks
 * React Query hooks for category operations
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";
import { queryKeys } from "../queryKeys";

/**
 * Fetch all categories with optional filters
 */
export function useCategories(filters = {}) {
  return useQuery({
    queryKey: queryKeys.categories.list(filters),
    queryFn: async () => {
      const response = await apiClient.findAll4(filters);
      return response.data;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes (categories change less frequently)
  });
}

/**
 * Fetch a single category by ID
 */
export function useCategory(id, options = {}) {
  return useQuery({
    queryKey: queryKeys.categories.detail(id),
    queryFn: async () => {
      const response = await apiClient.findOne4(id);
      return response.data;
    },
    enabled: !!id && options.enabled !== false,
    staleTime: 10 * 60 * 1000,
  });
}

/**
 * Create a new category
 */
export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (categoryData) => {
      const response = await apiClient.create4(categoryData);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate category lists
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.lists() });
    },
  });
}

/**
 * Update an existing category
 */
export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await apiClient.update4(id, data);
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Update the category detail cache
      queryClient.setQueryData(queryKeys.categories.detail(variables.id), data);

      // Invalidate category lists
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.lists() });

      // Also invalidate products since categories affect product display
      queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}

/**
 * Delete a category
 */
export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const response = await apiClient.remove2(id);
      return response.data;
    },
    onSuccess: (data, id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: queryKeys.categories.detail(id) });

      // Invalidate category lists
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.lists() });

      // Invalidate products that may reference this category
      queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}
