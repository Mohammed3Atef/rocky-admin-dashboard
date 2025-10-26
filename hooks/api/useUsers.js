/**
 * User API Hooks
 * React Query hooks for user management operations
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";
import { queryKeys } from "../queryKeys";

/**
 * Fetch all users with optional filters
 */
export function useUsers(filters = {}) {
  return useQuery({
    queryKey: queryKeys.users.list(filters),
    queryFn: async () => {
      const response = await apiClient.users.findAll(filters);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Fetch a single user by ID
 */
export function useUser(id, options = {}) {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: async () => {
      const response = await apiClient.users.findOne(id);
      return response.data;
    },
    enabled: !!id && options.enabled !== false,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Fetch current user profile
 */
export function useProfile(options = {}) {
  return useQuery({
    queryKey: queryKeys.users.profile(),
    queryFn: async () => {
      const response = await apiClient.users.getProfile();
      return response.data;
    },
    enabled: options.enabled !== false,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Create a new user
 */
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userData) => {
      const response = await apiClient.users.create(userData);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate user lists
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
    },
  });
}

/**
 * Update an existing user
 */
export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await apiClient.users.update(id, data);
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Update the user detail cache
      queryClient.setQueryData(queryKeys.users.detail(variables.id), data);

      // Invalidate user lists
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });

      // If updating current user profile, invalidate profile cache
      queryClient.invalidateQueries({ queryKey: queryKeys.users.profile() });
    },
  });
}

/**
 * Update current user profile
 */
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      const response = await apiClient.users.updateProfile(data);
      return response.data;
    },
    onSuccess: (data) => {
      // Update profile cache
      queryClient.setQueryData(queryKeys.users.profile(), data);
    },
  });
}

/**
 * Delete a user
 */
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const response = await apiClient.users.remove(id);
      return response.data;
    },
    onSuccess: (data, id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: queryKeys.users.detail(id) });

      // Invalidate user lists
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
    },
  });
}

/**
 * Change password
 */
export function useChangePassword() {
  return useMutation({
    mutationFn: async ({ currentPassword, newPassword }) => {
      const response = await apiClient.users.changePassword({
        currentPassword,
        newPassword,
      });
      return response.data;
    },
  });
}

/**
 * Upload user avatar
 */
export function useUploadAvatar() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();
      formData.append("avatar", file);

      const response = await apiClient.users.uploadAvatar(formData);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate profile to refetch with new avatar
      queryClient.invalidateQueries({ queryKey: queryKeys.users.profile() });
    },
  });
}
