"use client";

// Force dynamic rendering
export const dynamic = "force-dynamic";

import { useDashboardWidgets } from "@/hooks/useDashboardWidgets";
import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { WidgetSettings } from "@/components/dashboard/WidgetSettings";
import { StatsWidget } from "@/components/widgets/StatsWidget";
import { RecentOrdersWidget } from "@/components/widgets/RecentOrdersWidget";
import { QuickActionsWidget } from "@/components/widgets/QuickActionsWidget";
import { RecentProductsWidget } from "@/components/widgets/RecentProductsWidget";
import { LoadingState } from "@/components/ui";

/**
 * Dashboard Home Page
 * Displays customizable widgets with drag-and-drop functionality
 */
export default function DashboardPage() {
  const {
    widgets,
    visibleWidgets,
    reorderWidgets,
    toggleWidget,
    resetLayout,
    isLoaded,
  } = useDashboardWidgets();

  // Wait for widgets to load from localStorage
  if (!isLoaded) {
    return <LoadingState message="Loading dashboard..." />;
  }

  // Widget components mapping
  const widgetComponents = {
    stats: <StatsWidget />,
    "recent-orders": <RecentOrdersWidget />,
    "quick-actions": <QuickActionsWidget />,
    "recent-products": <RecentProductsWidget />,
  };

  // Render widget by type
  const renderWidget = (widget) => {
    return widgetComponents[widget.type] || null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-admin-text">Dashboard</h1>
          <p className="text-admin-textLight mt-1">
            Welcome back! Here&apos;s an overview of your store
          </p>
        </div>
        <WidgetSettings
          widgets={widgets}
          onToggle={toggleWidget}
          onReset={resetLayout}
        />
      </div>

      {/* Empty State */}
      {visibleWidgets.length === 0 && (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <svg
            className="w-16 h-16 text-gray-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
            />
          </svg>
          <h3 className="text-lg font-semibold text-admin-text mb-2">
            No widgets visible
          </h3>
          <p className="text-sm text-admin-textLight mb-4">
            Click &quot;Customize&quot; to enable dashboard widgets
          </p>
          <WidgetSettings
            widgets={widgets}
            onToggle={toggleWidget}
            onReset={resetLayout}
          />
        </div>
      )}

      {/* Draggable Widget Grid */}
      {visibleWidgets.length > 0 && (
        <DashboardGrid widgets={widgets} onReorder={reorderWidgets}>
          {renderWidget}
        </DashboardGrid>
      )}

      {/* Help Text */}
      {visibleWidgets.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-blue-900 mb-1">
                Customize Your Dashboard
              </h4>
              <p className="text-sm text-blue-700">
                Hover over a widget and click the drag handle (⋮⋮) to reorder
                it. Use the &quot;Customize&quot; button to show/hide widgets or
                reset the layout.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
