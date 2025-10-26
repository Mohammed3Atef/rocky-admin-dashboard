/**
 * useAuth Hook
 * Provides authentication functionality using the API client
 */

import { useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";

/**
 * Custom hook to access authentication context
 * Must be used within an AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

export default useAuth;
