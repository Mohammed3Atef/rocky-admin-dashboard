/**
 * useRequireAuth Hook
 * Utility hook to ensure user is authenticated
 * Redirects to login if not authenticated
 */

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./useAuth";

/**
 * Hook to require authentication
 * Usage: const user = useRequireAuth();
 */
export function useRequireAuth(redirectTo = "/login") {
  const router = useRouter();
  const { user, isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push(redirectTo);
    }
  }, [isLoading, isAuthenticated, router, redirectTo]);

  return { user, isLoading, isAuthenticated };
}

export default useRequireAuth;
