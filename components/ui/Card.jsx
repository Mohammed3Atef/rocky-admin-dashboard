"use client";

/**
 * Card Component
 * Reusable card container for content
 */

import clsx from "clsx";

/**
 * Card Component
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.noPadding - Remove default padding
 */
export function Card({ children, className = "", noPadding = false }) {
  return (
    <div
      className={clsx(
        "bg-white rounded-lg shadow",
        !noPadding && "p-6",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Card Header Component
 */
export function CardHeader({ children, className = "", actions }) {
  return (
    <div
      className={clsx(
        "flex items-center justify-between pb-4 mb-4 border-b border-gray-200",
        className
      )}
    >
      <div className="flex-1">{children}</div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

/**
 * Card Title Component
 */
export function CardTitle({ children, className = "" }) {
  return (
    <h3 className={clsx("text-lg font-semibold text-admin-text", className)}>
      {children}
    </h3>
  );
}

/**
 * Card Description Component
 */
export function CardDescription({ children, className = "" }) {
  return (
    <p className={clsx("text-sm text-admin-textLight mt-1", className)}>
      {children}
    </p>
  );
}

/**
 * Card Content Component
 */
export function CardContent({ children, className = "" }) {
  return <div className={clsx("", className)}>{children}</div>;
}

/**
 * Card Footer Component
 */
export function CardFooter({ children, className = "" }) {
  return (
    <div
      className={clsx(
        "flex items-center justify-end gap-3 pt-4 mt-4 border-t border-gray-200",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Stat Card Component
 * Pre-styled card for displaying statistics
 */
export function StatCard({
  label,
  value,
  icon,
  change,
  changeType = "neutral",
  className = "",
}) {
  const changeColors = {
    positive: "text-green-600 bg-green-100",
    negative: "text-red-600 bg-red-100",
    neutral: "text-gray-600 bg-gray-100",
  };

  return (
    <Card className={className}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-admin-textLight mb-1">
            {label}
          </p>
          <p className="text-3xl font-bold text-admin-text">{value}</p>
          {change && (
            <p
              className={clsx(
                "inline-flex items-center text-xs font-medium px-2 py-1 rounded mt-2",
                changeColors[changeType]
              )}
            >
              {change}
            </p>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 p-3 bg-admin-highlight bg-opacity-10 rounded-lg text-admin-highlight">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}

export default Card;
