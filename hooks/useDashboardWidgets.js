/**
 * Dashboard Widgets Hook
 * Manages widget layout, order, and visibility with localStorage persistence
 */

import { useState, useEffect } from "react";

const STORAGE_KEY = "dashboard-widgets-layout";

const DEFAULT_WIDGETS = [
  { id: "stats", type: "stats", visible: true },
  { id: "recent-orders", type: "recent-orders", visible: true },
  { id: "quick-actions", type: "quick-actions", visible: true },
  { id: "recent-products", type: "recent-products", visible: true },
];

/**
 * Hook for managing dashboard widgets
 */
export function useDashboardWidgets() {
  const [widgets, setWidgets] = useState(DEFAULT_WIDGETS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setWidgets(parsed);
      } catch (error) {
        console.error("Failed to parse stored widgets:", error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever widgets change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(widgets));
    }
  }, [widgets, isLoaded]);

  // Reorder widgets (for drag and drop)
  const reorderWidgets = (startIndex, endIndex) => {
    setWidgets((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  };

  // Toggle widget visibility
  const toggleWidget = (widgetId) => {
    setWidgets((prev) =>
      prev.map((widget) =>
        widget.id === widgetId
          ? { ...widget, visible: !widget.visible }
          : widget
      )
    );
  };

  // Reset to default layout
  const resetLayout = () => {
    setWidgets(DEFAULT_WIDGETS);
  };

  // Get visible widgets
  const visibleWidgets = widgets.filter((widget) => widget.visible);

  return {
    widgets,
    visibleWidgets,
    reorderWidgets,
    toggleWidget,
    resetLayout,
    isLoaded,
  };
}

export default useDashboardWidgets;
