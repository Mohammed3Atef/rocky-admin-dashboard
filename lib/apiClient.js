/**
 * API Client Wrapper
 * Wraps the generated API client with authentication, error handling, and helpers
 */

import axios from "axios";
import { Api } from "./Api";
import { HttpClient } from "./http-client";
import { API_CONFIG } from "./config";

/**
 * Token management utilities
 */
export const TokenManager = {
  /**
   * Get access token from storage
   */
  getAccessToken() {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("access_token");
  },

  /**
   * Get refresh token from storage
   */
  getRefreshToken() {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("refresh_token");
  },

  /**
   * Save tokens to storage
   */
  saveTokens(accessToken, refreshToken) {
    if (typeof window === "undefined") return;
    if (accessToken) localStorage.setItem("access_token", accessToken);
    if (refreshToken) localStorage.setItem("refresh_token", refreshToken);
  },

  /**
   * Clear tokens from storage
   */
  clearTokens() {
    if (typeof window === "undefined") return;
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
  },

  /**
   * Save user data to storage
   */
  saveUser(user) {
    if (typeof window === "undefined") return;
    localStorage.setItem("user", JSON.stringify(user));
  },

  /**
   * Get user data from storage
   */
  getUser() {
    if (typeof window === "undefined") return null;
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },
};

/**
 * Create axios instance with interceptors
 */
const createAxiosInstance = () => {
  const instance = axios.create({
    baseURL: API_CONFIG.baseURL,
    timeout: API_CONFIG.timeout,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request interceptor - add auth token
  instance.interceptors.request.use(
    (config) => {
      const token = TokenManager.getAccessToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor - handle errors
  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      // Handle 401 errors (token expired)
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const refreshToken = TokenManager.getRefreshToken();
          if (refreshToken) {
            // Try to refresh the token
            const response = await axios.post(
              `${API_CONFIG.baseURL}/v1/auth/refresh`,
              { refresh_token: refreshToken }
            );

            const { access_token, refresh_token: newRefreshToken } =
              response.data;
            TokenManager.saveTokens(access_token, newRefreshToken);

            // Retry original request with new token
            originalRequest.headers.Authorization = `Bearer ${access_token}`;
            return instance(originalRequest);
          }
        } catch (refreshError) {
          // Refresh failed, clear tokens and redirect to login
          TokenManager.clearTokens();
          if (typeof window !== "undefined") {
            window.location.href = "/login";
          }
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

/**
 * Create and configure API client instance
 */
function createApiClient() {
  const axiosInstance = createAxiosInstance();
  const httpClient = new HttpClient({
    baseURL: API_CONFIG.baseURL,
    axios: axiosInstance,
  });

  return new Api(httpClient);
}

/**
 * Singleton API client instance
 */
export const apiClient = createApiClient();

/**
 * Helper function for making authenticated API calls
 * @param {Function} apiCall - API call function
 * @param {Object} options - Options for error handling
 */
export async function apiFetch(apiCall, options = {}) {
  const { showError = true, defaultValue = null } = options;

  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    if (showError) {
      console.error("API Error:", error.response?.data || error.message);
    }

    if (options.onError) {
      options.onError(error);
    }

    if (defaultValue !== null) {
      return defaultValue;
    }

    throw error;
  }
}

/**
 * API error handler
 */
export function handleApiError(error) {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;

    switch (status) {
      case 400:
        return {
          error: "Bad Request",
          message: data.message || "Invalid request",
        };
      case 401:
        return { error: "Unauthorized", message: "Please login to continue" };
      case 403:
        return { error: "Forbidden", message: "You do not have permission" };
      case 404:
        return { error: "Not Found", message: "Resource not found" };
      case 500:
        return {
          error: "Server Error",
          message: "An error occurred on the server",
        };
      default:
        return { error: "Error", message: data.message || "An error occurred" };
    }
  } else if (error.request) {
    // Request made but no response
    return { error: "Network Error", message: "Unable to connect to server" };
  } else {
    // Something else happened
    return { error: "Error", message: error.message || "An error occurred" };
  }
}

/**
 * Export API client and utilities
 */
export default apiClient;
