"use client";

/**
 * Skeleton Component
 * Loading placeholder for content
 */

import clsx from "clsx";

/**
 * Basic Skeleton
 */
export function Skeleton({ className, ...props }) {
  return (
    <div
      className={clsx("animate-pulse bg-gray-200 rounded", className)}
      {...props}
    />
  );
}

/**
 * Skeleton Text (single line)
 */
export function SkeletonText({ className, lines = 1 }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={clsx("h-4 w-full", className)} />
      ))}
    </div>
  );
}

/**
 * Skeleton Card
 */
export function SkeletonCard({ className }) {
  return (
    <div className={clsx("bg-white rounded-lg shadow p-6", className)}>
      <Skeleton className="h-6 w-1/3 mb-4" />
      <SkeletonText lines={3} />
    </div>
  );
}

/**
 * Skeleton Table
 */
export function SkeletonTable({ rows = 5, columns = 4 }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="border-b border-gray-200 p-4">
        <div className="flex gap-4">
          {Array.from({ length: columns }).map((_, i) => (
            <Skeleton key={i} className="h-4 flex-1" />
          ))}
        </div>
      </div>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="border-b border-gray-200 p-4">
          <div className="flex gap-4">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <Skeleton key={colIndex} className="h-4 flex-1" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Skeleton Avatar
 */
export function SkeletonAvatar({ size = "md" }) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  return <Skeleton className={clsx("rounded-full", sizes[size])} />;
}

/**
 * Skeleton Button
 */
export function SkeletonButton({ className }) {
  return <Skeleton className={clsx("h-10 w-24 rounded-lg", className)} />;
}

export default Skeleton;
