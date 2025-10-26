"use client";

/**
 * Table Component
 * Reusable table with sorting and responsive design
 */

import { useState } from "react";
import clsx from "clsx";

/**
 * Table Component
 *
 * @param {Object} props - Component props
 * @param {Array} props.columns - Column definitions
 * @param {Array} props.data - Table data
 * @param {boolean} props.sortable - Enable sorting
 * @param {function} props.onRowClick - Row click handler
 * @param {React.ReactNode} props.emptyState - Empty state component
 */
export function Table({
  columns = [],
  data = [],
  sortable = true,
  onRowClick,
  emptyState,
  className = "",
}) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Sort data
  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (aValue < bValue) {
      return sortConfig.direction === "asc" ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === "asc" ? 1 : -1;
    }
    return 0;
  });

  // Handle sort
  const handleSort = (key) => {
    if (!sortable) return;

    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Empty state
  if (data.length === 0) {
    return (
      emptyState || (
        <div className="text-center py-8 text-admin-textLight">
          No data available
        </div>
      )
    );
  }

  return (
    <div className={clsx("overflow-x-auto", className)}>
      <table className="min-w-full divide-y divide-gray-200">
        {/* Table Head */}
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                onClick={() =>
                  column.sortable !== false && handleSort(column.key)
                }
                className={clsx(
                  "px-6 py-3 text-left text-xs font-medium text-admin-textLight uppercase tracking-wider",
                  column.sortable !== false &&
                    sortable &&
                    "cursor-pointer hover:bg-gray-100 transition-colors select-none"
                )}
              >
                <div className="flex items-center gap-2">
                  <span>{column.header}</span>
                  {column.sortable !== false && sortable && (
                    <span className="text-gray-400">
                      {sortConfig.key === column.key ? (
                        sortConfig.direction === "asc" ? (
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" />
                          </svg>
                        )
                      ) : (
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M5 12a1 1 0 102 0V6.414l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L5 6.414V12zM15 8a1 1 0 10-2 0v5.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L15 13.586V8z" />
                        </svg>
                      )}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="bg-white divide-y divide-gray-200">
          {sortedData.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              onClick={() => onRowClick && onRowClick(row)}
              className={clsx(
                "transition-colors",
                onRowClick && "cursor-pointer hover:bg-gray-50"
              )}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className="px-6 py-4 whitespace-nowrap text-sm text-admin-text"
                >
                  {column.render
                    ? column.render(row[column.key], row)
                    : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Simple Table Component (without sorting)
 */
export function SimpleTable({ children, className = "" }) {
  return (
    <div className={clsx("overflow-x-auto", className)}>
      <table className="min-w-full divide-y divide-gray-200">{children}</table>
    </div>
  );
}

/**
 * Table components for manual table building
 */
export function TableHead({ children, className = "" }) {
  return <thead className={clsx("bg-gray-50", className)}>{children}</thead>;
}

export function TableBody({ children, className = "" }) {
  return (
    <tbody className={clsx("bg-white divide-y divide-gray-200", className)}>
      {children}
    </tbody>
  );
}

export function TableRow({ children, onClick, className = "" }) {
  return (
    <tr
      onClick={onClick}
      className={clsx(
        "transition-colors",
        onClick && "cursor-pointer hover:bg-gray-50",
        className
      )}
    >
      {children}
    </tr>
  );
}

export function TableHeader({ children, className = "" }) {
  return (
    <th
      className={clsx(
        "px-6 py-3 text-left text-xs font-medium text-admin-textLight uppercase tracking-wider",
        className
      )}
    >
      {children}
    </th>
  );
}

export function TableCell({ children, className = "" }) {
  return (
    <td
      className={clsx(
        "px-6 py-4 whitespace-nowrap text-sm text-admin-text",
        className
      )}
    >
      {children}
    </td>
  );
}

export default Table;
