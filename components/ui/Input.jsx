"use client";

/**
 * Input Component
 * Reusable input field with label, error, and helper text
 */

import clsx from "clsx";

/**
 * Input Component
 *
 * @param {Object} props - Component props
 * @param {string} props.label - Input label
 * @param {string} props.error - Error message
 * @param {string} props.helperText - Helper text below input
 * @param {boolean} props.required - Required field indicator
 * @param {boolean} props.disabled - Disabled state
 * @param {string} props.className - Additional CSS classes
 * @param {React.ReactNode} props.leftIcon - Icon on the left
 * @param {React.ReactNode} props.rightIcon - Icon on the right
 */
export function Input({
  label,
  error,
  helperText,
  required = false,
  disabled = false,
  className = "",
  leftIcon,
  rightIcon,
  id,
  ...props
}) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx("w-full", className)}>
      {/* Label */}
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-admin-text mb-1.5"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input Container */}
      <div className="relative">
        {/* Left Icon */}
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-admin-textLight">
            {leftIcon}
          </div>
        )}

        {/* Input Field */}
        <input
          id={inputId}
          disabled={disabled}
          className={clsx(
            // Base styles
            "block w-full rounded-lg border transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-offset-0",
            // Padding
            leftIcon ? "pl-10" : "pl-3",
            rightIcon ? "pr-10" : "pr-3",
            "py-2",
            // Normal state
            !error &&
              "border-admin-border focus:border-admin-highlight focus:ring-admin-highlight",
            // Error state
            error && "border-red-500 focus:border-red-500 focus:ring-red-500",
            // Disabled state
            disabled && "bg-gray-100 cursor-not-allowed opacity-60"
          )}
          {...props}
        />

        {/* Right Icon */}
        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-admin-textLight">
            {rightIcon}
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
          <svg
            className="w-4 h-4 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}

      {/* Helper Text */}
      {helperText && !error && (
        <p className="mt-1.5 text-sm text-admin-textLight">{helperText}</p>
      )}
    </div>
  );
}

/**
 * Textarea Component
 */
export function Textarea({
  label,
  error,
  helperText,
  required = false,
  disabled = false,
  className = "",
  rows = 4,
  id,
  ...props
}) {
  const textareaId =
    id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx("w-full", className)}>
      {/* Label */}
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-admin-text mb-1.5"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Textarea Field */}
      <textarea
        id={textareaId}
        rows={rows}
        disabled={disabled}
        className={clsx(
          // Base styles
          "block w-full px-3 py-2 rounded-lg border transition-colors resize-y",
          "focus:outline-none focus:ring-2 focus:ring-offset-0",
          // Normal state
          !error &&
            "border-admin-border focus:border-admin-highlight focus:ring-admin-highlight",
          // Error state
          error && "border-red-500 focus:border-red-500 focus:ring-red-500",
          // Disabled state
          disabled && "bg-gray-100 cursor-not-allowed opacity-60"
        )}
        {...props}
      />

      {/* Error Message */}
      {error && (
        <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
          <svg
            className="w-4 h-4 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}

      {/* Helper Text */}
      {helperText && !error && (
        <p className="mt-1.5 text-sm text-admin-textLight">{helperText}</p>
      )}
    </div>
  );
}

/**
 * Select Component
 */
export function Select({
  label,
  error,
  helperText,
  required = false,
  disabled = false,
  className = "",
  options = [],
  placeholder = "Select an option",
  id,
  ...props
}) {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx("w-full", className)}>
      {/* Label */}
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-admin-text mb-1.5"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Select Field */}
      <select
        id={selectId}
        disabled={disabled}
        className={clsx(
          // Base styles
          "block w-full px-3 py-2 rounded-lg border transition-colors appearance-none bg-white",
          "focus:outline-none focus:ring-2 focus:ring-offset-0",
          // Normal state
          !error &&
            "border-admin-border focus:border-admin-highlight focus:ring-admin-highlight",
          // Error state
          error && "border-red-500 focus:border-red-500 focus:ring-red-500",
          // Disabled state
          disabled && "bg-gray-100 cursor-not-allowed opacity-60",
          // Custom arrow
          "bg-no-repeat bg-right pr-10",
          "bg-[length:1.5em_1.5em]",
          "bg-[position:right_0.5rem_center]"
        )}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
        }}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {/* Error Message */}
      {error && (
        <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
          <svg
            className="w-4 h-4 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}

      {/* Helper Text */}
      {helperText && !error && (
        <p className="mt-1.5 text-sm text-admin-textLight">{helperText}</p>
      )}
    </div>
  );
}

export default Input;
