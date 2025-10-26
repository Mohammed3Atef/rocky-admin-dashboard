import { LoadingState } from "../components/ui";

/**
 * Global Loading Component
 * Displayed while pages are loading
 */
export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-admin-bg">
      <LoadingState message="Loading..." />
    </div>
  );
}
