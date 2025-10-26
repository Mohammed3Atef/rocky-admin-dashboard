"use client";

/**
 * AuthProvider
 * Manages authentication state and provides auth methods to the app
 */

import { createContext, useState, useEffect, useCallback } from "react";
import apiClient, { TokenManager, handleApiError } from "../lib/apiClient";

export const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * Wraps the app and provides authentication context
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  /**
   * Initialize auth state from storage on mount
   */
  useEffect(() => {
    const initAuth = () => {
      try {
        const storedUser = TokenManager.getUser();
        const accessToken = TokenManager.getAccessToken();

        if (storedUser && accessToken) {
          setUser(storedUser);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error("Failed to initialize auth:", error);
        TokenManager.clearTokens();
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  /**
   * Login with email and password
   */
  const login = useCallback(async (email, password) => {
    try {
      setIsLoading(true);

      const response = await apiClient.login({
        email,
        password,
      });

      const { access_token, refresh_token, user: userData } = response.data;

      // Save tokens and user data
      TokenManager.saveTokens(access_token, refresh_token);
      TokenManager.saveUser(userData);

      // Update state
      setUser(userData);
      setIsAuthenticated(true);

      return { success: true, user: userData };
    } catch (error) {
      const errorInfo = handleApiError(error);
      console.error("Login failed:", errorInfo);

      return {
        success: false,
        error: errorInfo.error,
        message: errorInfo.message,
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Register new user
   */
  const register = useCallback(async (userData) => {
    try {
      setIsLoading(true);

      const response = await apiClient.register(userData);

      const { access_token, refresh_token, user: newUser } = response.data;

      // Save tokens and user data
      TokenManager.saveTokens(access_token, refresh_token);
      TokenManager.saveUser(newUser);

      // Update state
      setUser(newUser);
      setIsAuthenticated(true);

      return { success: true, user: newUser };
    } catch (error) {
      const errorInfo = handleApiError(error);
      console.error("Registration failed:", errorInfo);

      return {
        success: false,
        error: errorInfo.error,
        message: errorInfo.message,
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Logout user
   */
  const logout = useCallback(async () => {
    try {
      // Call logout endpoint (fire and forget)
      await apiClient.logout().catch(() => {
        // Ignore errors, we're logging out anyway
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // Clear local state and storage
      TokenManager.clearTokens();
      setUser(null);
      setIsAuthenticated(false);
    }
  }, []);

  /**
   * Get current user profile from server
   */
  const refreshUser = useCallback(async () => {
    try {
      const response = await apiClient.getProfile();
      const userData = response.data;

      // Update stored user data
      TokenManager.saveUser(userData);
      setUser(userData);

      return { success: true, user: userData };
    } catch (error) {
      const errorInfo = handleApiError(error);
      console.error("Failed to refresh user:", errorInfo);

      // If unauthorized, logout
      if (error.response?.status === 401) {
        await logout();
      }

      return {
        success: false,
        error: errorInfo.error,
        message: errorInfo.message,
      };
    }
  }, [logout]);

  /**
   * Update user profile
   */
  const updateProfile = useCallback(async (updates) => {
    try {
      const response = await apiClient.updateProfile(updates);
      const userData = response.data;

      // Update stored user data
      TokenManager.saveUser(userData);
      setUser(userData);

      return { success: true, user: userData };
    } catch (error) {
      const errorInfo = handleApiError(error);
      console.error("Failed to update profile:", errorInfo);

      return {
        success: false,
        error: errorInfo.error,
        message: errorInfo.message,
      };
    }
  }, []);

  /**
   * Change password
   */
  const changePassword = useCallback(async (currentPassword, newPassword) => {
    try {
      await apiClient.changePassword({
        current_password: currentPassword,
        new_password: newPassword,
      });

      return { success: true };
    } catch (error) {
      const errorInfo = handleApiError(error);
      console.error("Failed to change password:", errorInfo);

      return {
        success: false,
        error: errorInfo.error,
        message: errorInfo.message,
      };
    }
  }, []);

  const value = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    register,
    refreshUser,
    updateProfile,
    changePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
