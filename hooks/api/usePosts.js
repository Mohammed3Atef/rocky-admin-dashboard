/**
 * Post API Hooks
 * React Query hooks for blog post operations
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";
import { queryKeys } from "../queryKeys";

/**
 * Fetch all posts with optional filters
 */
export function usePosts(filters = {}) {
  return useQuery({
    queryKey: queryKeys.posts.list(filters),
    queryFn: async () => {
      const response = await apiClient.posts.findAll(filters);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Fetch a single post by ID
 */
export function usePost(id, options = {}) {
  return useQuery({
    queryKey: queryKeys.posts.detail(id),
    queryFn: async () => {
      const response = await apiClient.posts.findOne(id);
      return response.data;
    },
    enabled: !!id && options.enabled !== false,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Create a new post
 */
export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postData) => {
      const response = await apiClient.posts.create(postData);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate post lists
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.lists() });
    },
  });
}

/**
 * Update an existing post
 */
export function useUpdatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await apiClient.posts.update(id, data);
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Update the post detail cache
      queryClient.setQueryData(queryKeys.posts.detail(variables.id), data);

      // Invalidate post lists
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.lists() });
    },
  });
}

/**
 * Delete a post
 */
export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const response = await apiClient.posts.remove(id);
      return response.data;
    },
    onSuccess: (data, id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: queryKeys.posts.detail(id) });

      // Invalidate post lists
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.lists() });
    },
  });
}

/**
 * Publish a draft post
 */
export function usePublishPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const response = await apiClient.posts.update(id, {
        status: "published",
      });
      return response.data;
    },
    onSuccess: (data, id) => {
      // Update the post detail cache
      queryClient.setQueryData(queryKeys.posts.detail(id), data);

      // Invalidate post lists
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.lists() });
    },
  });
}

/**
 * Unpublish a post
 */
export function useUnpublishPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const response = await apiClient.posts.update(id, { status: "draft" });
      return response.data;
    },
    onSuccess: (data, id) => {
      // Update the post detail cache
      queryClient.setQueryData(queryKeys.posts.detail(id), data);

      // Invalidate post lists
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.lists() });
    },
  });
}
