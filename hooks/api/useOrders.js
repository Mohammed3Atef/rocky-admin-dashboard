/**
 * Order API Hooks
 * React Query hooks for order operations
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";
import { queryKeys } from "../queryKeys";

/**
 * Fetch all orders with optional filters
 */
export function useOrders(filters = {}) {
  return useQuery({
    queryKey: queryKeys.orders.list(filters),
    queryFn: async () => {
      const response = await apiClient.getUserOrders2(filters);
      return response.data;
    },
    staleTime: 3 * 60 * 1000, // 3 minutes
  });
}

/**
 * Fetch user's orders
 */
export function useUserOrders(userId, options = {}) {
  return useQuery({
    queryKey: [...queryKeys.users.detail(userId), "orders"],
    queryFn: async () => {
      const response = await apiClient.getUserOrders2({ userId });
      return response.data;
    },
    enabled: !!userId && options.enabled !== false,
    staleTime: 3 * 60 * 1000,
  });
}

/**
 * Fetch a single order by ID
 */
export function useOrder(id, options = {}) {
  return useQuery({
    queryKey: queryKeys.orders.detail(id),
    queryFn: async () => {
      const response = await apiClient.getOrder(id);
      return response.data;
    },
    enabled: !!id && options.enabled !== false,
    staleTime: 3 * 60 * 1000,
  });
}

/**
 * Create a new order
 */
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderData) => {
      const response = await apiClient.createOrder(orderData);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate order lists
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.lists() });

      // Also invalidate cart since order was placed
      queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });
    },
  });
}

/**
 * Update order status
 */
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }) => {
      const response = await apiClient.updateStatus(id, { status });
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Update the order detail cache
      queryClient.setQueryData(queryKeys.orders.detail(variables.id), data);

      // Invalidate order lists
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.lists() });
    },
  });
}

/**
 * Update an existing order
 */
export function useUpdateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await apiClient.updateStatus(id, data);
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Update the order detail cache
      queryClient.setQueryData(queryKeys.orders.detail(variables.id), data);

      // Invalidate order lists
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.lists() });
    },
  });
}

/**
 * Cancel an order
 */
export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, reason }) => {
      const response = await apiClient.cancelOrder(id, { reason });
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Update the order detail cache
      queryClient.setQueryData(queryKeys.orders.detail(variables.id), data);

      // Invalidate order lists
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.lists() });
    },
  });
}

/**
 * Delete an order (Admin only)
 * Note: Most backends don't support deleting orders, use cancel instead
 */
export function useDeleteOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      // Using cancel as delete is not available in the API
      const response = await apiClient.cancelOrder(id, {
        reason: "Deleted by admin",
      });
      return response.data;
    },
    onSuccess: (data, id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: queryKeys.orders.detail(id) });

      // Invalidate order lists
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.lists() });
    },
  });
}
