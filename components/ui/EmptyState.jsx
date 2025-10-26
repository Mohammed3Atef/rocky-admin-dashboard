"use client";

/**
 * EmptyState Component
 * Display when there's no data to show
 */

import clsx from "clsx";

/**
 * EmptyState Component
 *
 * @param {Object} props - Component props
 * @param {string} props.title - Empty state title
 * @param {string} props.description - Empty state description
 * @param {React.ReactNode} props.icon - Custom icon
 * @param {React.ReactNode} props.action - Action button or element
 * @param {string} props.className - Additional CSS classes
 */
export function EmptyState({
  title = "No data found",
  description,
  icon,
  action,
  className = "",
}) {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center py-12 px-4 text-center",
        className
      )}
    >
      {/* Icon */}
      {icon ? (
        <div className="mb-4 text-admin-textLight">{icon}</div>
      ) : (
        <svg
          className="w-16 h-16 text-gray-300 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
      )}

      {/* Title */}
      <h3 className="text-lg font-semibold text-admin-text mb-2">{title}</h3>

      {/* Description */}
      {description && (
        <p className="text-sm text-admin-textLight max-w-md mb-6">
          {description}
        </p>
      )}

      {/* Action */}
      {action && <div>{action}</div>}
    </div>
  );
}

/**
 * Loading State Component
 */
export function LoadingState({ message = "Loading...", className = "" }) {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center py-12 px-4",
        className
      )}
    >
      {/* Spinner */}
      <svg
        className="animate-spin h-10 w-10 text-admin-highlight mb-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>

      {/* Message */}
      <p className="text-sm text-admin-textLight">{message}</p>
    </div>
  );
}

/**
 * Error State Component
 */
export function ErrorState({
  title = "Something went wrong",
  description = "An error occurred while loading the data.",
  onRetry,
  className = "",
}) {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center py-12 px-4 text-center",
        className
      )}
    >
      {/* Error Icon */}
      <svg
        className="w-16 h-16 text-red-400 mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>

      {/* Title */}
      <h3 className="text-lg font-semibold text-admin-text mb-2">{title}</h3>

      {/* Description */}
      <p className="text-sm text-admin-textLight max-w-md mb-6">
        {description}
      </p>

      {/* Retry Button */}
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-admin-highlight text-white rounded-lg hover:bg-admin-highlightHover transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

/**
 * No Results State Component
 * For search or filter results
 */
export function NoResultsState({ query, onClear, className = "" }) {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center py-12 px-4 text-center",
        className
      )}
    >
      {/* Search Icon */}
      <svg
        className="w-16 h-16 text-gray-300 mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>

      {/* Title */}
      <h3 className="text-lg font-semibold text-admin-text mb-2">
        No results found
      </h3>

      {/* Description */}
      <p className="text-sm text-admin-textLight max-w-md mb-6">
        {query
          ? `No results found for "${query}". Try adjusting your search.`
          : "No results found. Try adjusting your filters."}
      </p>

      {/* Clear Button */}
      {onClear && (
        <button
          onClick={onClear}
          className="px-4 py-2 text-sm text-admin-highlight hover:underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}

export default EmptyState;
