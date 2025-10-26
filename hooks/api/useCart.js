/**
 * Cart API Hooks
 * React Query hooks for shopping cart operations
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";
import { queryKeys } from "../queryKeys";

/**
 * Fetch current user's cart
 */
export function useCart(options = {}) {
  return useQuery({
    queryKey: queryKeys.cart.current(),
    queryFn: async () => {
      const response = await apiClient.cart.getCart();
      return response.data;
    },
    enabled: options.enabled !== false,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
}

/**
 * Add item to cart
 */
export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, quantity = 1 }) => {
      const response = await apiClient.cart.addItem({ productId, quantity });
      return response.data;
    },
    onMutate: async ({ productId, quantity }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: queryKeys.cart.current() });

      // Snapshot previous cart
      const previousCart = queryClient.getQueryData(queryKeys.cart.current());

      // Optimistically update cart
      queryClient.setQueryData(queryKeys.cart.current(), (old) => {
        if (!old) return old;

        const existingItemIndex = old.items?.findIndex(
          (item) => item.productId === productId
        );

        if (existingItemIndex >= 0) {
          // Update existing item quantity
          const newItems = [...old.items];
          newItems[existingItemIndex] = {
            ...newItems[existingItemIndex],
            quantity: newItems[existingItemIndex].quantity + quantity,
          };
          return { ...old, items: newItems };
        } else {
          // Add new item
          return {
            ...old,
            items: [...(old.items || []), { productId, quantity }],
          };
        }
      });

      return { previousCart };
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousCart) {
        queryClient.setQueryData(
          queryKeys.cart.current(),
          context.previousCart
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cart.current() });
    },
  });
}

/**
 * Update cart item quantity
 */
export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ itemId, quantity }) => {
      const response = await apiClient.cart.updateItem(itemId, { quantity });
      return response.data;
    },
    onMutate: async ({ itemId, quantity }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.cart.current() });

      const previousCart = queryClient.getQueryData(queryKeys.cart.current());

      // Optimistically update
      queryClient.setQueryData(queryKeys.cart.current(), (old) => {
        if (!old) return old;

        const newItems = old.items?.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        );

        return { ...old, items: newItems };
      });

      return { previousCart };
    },
    onError: (err, variables, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(
          queryKeys.cart.current(),
          context.previousCart
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cart.current() });
    },
  });
}

/**
 * Remove item from cart
 */
export function useRemoveFromCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId) => {
      const response = await apiClient.cart.removeItem(itemId);
      return response.data;
    },
    onMutate: async (itemId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.cart.current() });

      const previousCart = queryClient.getQueryData(queryKeys.cart.current());

      // Optimistically remove item
      queryClient.setQueryData(queryKeys.cart.current(), (old) => {
        if (!old) return old;

        const newItems = old.items?.filter((item) => item.id !== itemId);
        return { ...old, items: newItems };
      });

      return { previousCart };
    },
    onError: (err, variables, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(
          queryKeys.cart.current(),
          context.previousCart
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cart.current() });
    },
  });
}

/**
 * Clear entire cart
 */
export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await apiClient.cart.clearCart();
      return response.data;
    },
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.cart.current(), { items: [] });
    },
  });
}
