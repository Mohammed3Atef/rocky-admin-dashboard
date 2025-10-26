"use client";

/**
 * Button Component
 * Reusable button with multiple variants and sizes
 */

import clsx from "clsx";

/**
 * Button variants and their styles
 */
const variants = {
  primary:
    "bg-admin-highlight text-white hover:bg-admin-highlightHover focus:ring-admin-highlight",
  secondary:
    "bg-gray-200 text-admin-text hover:bg-gray-300 focus:ring-gray-400",
  danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
  success: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
  outline:
    "border-2 border-admin-highlight text-admin-highlight hover:bg-admin-highlight hover:text-white focus:ring-admin-highlight",
  ghost: "text-admin-highlight hover:bg-blue-50 focus:ring-admin-highlight",
  link: "text-admin-highlight hover:underline focus:ring-admin-highlight",
};

/**
 * Button sizes
 */
const sizes = {
  xs: "px-2 py-1 text-xs",
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-base",
  xl: "px-6 py-3 text-base",
};

/**
 * Button Component
 *
 * @param {Object} props - Component props
 * @param {string} props.variant - Button variant (primary, secondary, danger, etc.)
 * @param {string} props.size - Button size (xs, sm, md, lg, xl)
 * @param {boolean} props.disabled - Disabled state
 * @param {boolean} props.loading - Loading state
 * @param {boolean} props.fullWidth - Full width button
 * @param {string} props.className - Additional CSS classes
 * @param {React.ReactNode} props.children - Button content
 * @param {React.ReactNode} props.leftIcon - Icon on the left
 * @param {React.ReactNode} props.rightIcon - Icon on the right
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  className = "",
  children,
  leftIcon,
  rightIcon,
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={clsx(
        // Base styles
        "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
        // Variant styles
        variants[variant],
        // Size styles
        sizes[size],
        // Full width
        fullWidth && "w-full",
        // Disabled state
        (disabled || loading) && "opacity-50 cursor-not-allowed",
        // Custom classes
        className
      )}
      {...props}
    >
      {/* Left Icon */}
      {leftIcon && !loading && (
        <span className="flex-shrink-0">{leftIcon}</span>
      )}

      {/* Loading Spinner */}
      {loading && (
        <svg
          className="animate-spin h-4 w-4 flex-shrink-0"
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
      )}

      {/* Button Text */}
      <span>{children}</span>

      {/* Right Icon */}
      {rightIcon && !loading && (
        <span className="flex-shrink-0">{rightIcon}</span>
      )}
    </button>
  );
}

/**
 * Icon Button Component
 * Square button with only an icon
 */
export function IconButton({
  variant = "ghost",
  size = "md",
  disabled = false,
  loading = false,
  className = "",
  children,
  ...props
}) {
  const iconSizes = {
    xs: "p-1",
    sm: "p-1.5",
    md: "p-2",
    lg: "p-2.5",
    xl: "p-3",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={clsx(
        // Base styles
        "inline-flex items-center justify-center rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
        // Variant styles
        variants[variant],
        // Size styles
        iconSizes[size],
        // Disabled state
        (disabled || loading) && "opacity-50 cursor-not-allowed",
        // Custom classes
        className
      )}
      {...props}
    >
      {loading ? (
        <svg
          className="animate-spin h-5 w-5"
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
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
