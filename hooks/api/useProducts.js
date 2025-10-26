/**
 * Product API Hooks
 * React Query hooks for product operations
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";
import { queryKeys } from "../queryKeys";

/**
 * Fetch all products with optional filters
 */
export function useProducts(filters = {}) {
  return useQuery({
    queryKey: queryKeys.products.list(filters),
    queryFn: async () => {
      const response = await apiClient.findAll3(filters);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Fetch a single product by ID
 */
export function useProduct(id, options = {}) {
  return useQuery({
    queryKey: queryKeys.products.detail(id),
    queryFn: async () => {
      const response = await apiClient.findOne3(id);
      return response.data;
    },
    enabled: !!id && options.enabled !== false,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Create a new product
 */
export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productData) => {
      const response = await apiClient.create3(productData);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate product lists to refetch
      queryClient.invalidateQueries({ queryKey: queryKeys.products.lists() });
    },
  });
}

/**
 * Update an existing product
 */
export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await apiClient.update3(id, data);
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Update the product detail cache
      queryClient.setQueryData(queryKeys.products.detail(variables.id), data);

      // Invalidate product lists
      queryClient.invalidateQueries({ queryKey: queryKeys.products.lists() });
    },
  });
}

/**
 * Delete a product
 */
export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const response = await apiClient.remove(id);
      return response.data;
    },
    onSuccess: (data, id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: queryKeys.products.detail(id) });

      // Invalidate product lists
      queryClient.invalidateQueries({ queryKey: queryKeys.products.lists() });
    },
  });
}

/**
 * Search products
 */
export function useSearchProducts(query, options = {}) {
  return useQuery({
    queryKey: queryKeys.search.products(query),
    queryFn: async () => {
      const response = await apiClient.search({ q: query });
      return response.data;
    },
    enabled: !!query && options.enabled !== false,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

/**
 * Bulk update products (optimistic update)
 */
export function useBulkUpdateProducts() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updates) => {
      // Assuming API supports bulk update
      const promises = updates.map(({ id, data }) =>
        apiClient.products.update(id, data)
      );
      return Promise.all(promises);
    },
    onMutate: async (updates) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: queryKeys.products.all });

      // Snapshot previous values
      const previousProducts = queryClient.getQueryData(
        queryKeys.products.lists()
      );

      // Optimistically update
      updates.forEach(({ id, data }) => {
        queryClient.setQueryData(queryKeys.products.detail(id), (old) => ({
          ...old,
          ...data,
        }));
      });

      return { previousProducts };
    },
    onError: (err, updates, context) => {
      // Rollback on error
      if (context?.previousProducts) {
        queryClient.setQueryData(
          queryKeys.products.lists(),
          context.previousProducts
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}
