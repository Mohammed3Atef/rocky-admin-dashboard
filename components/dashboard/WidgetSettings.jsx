"use client";

import { useState } from "react";
import { Button, Modal } from "@/components/ui";

/**
 * Widget Settings Component
 * Allows users to toggle widget visibility and reset layout
 */
export function WidgetSettings({ widgets, onToggle, onReset }) {
  const [isOpen, setIsOpen] = useState(false);

  const widgetNames = {
    stats: "Statistics Overview",
    "recent-orders": "Recent Orders",
    "quick-actions": "Quick Actions",
    "recent-products": "Recent Products",
  };

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setIsOpen(true)}
        leftIcon={
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
              clipRule="evenodd"
            />
          </svg>
        }
      >
        Customize
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Dashboard Settings"
      >
        <div className="space-y-6">
          {/* Widget Visibility */}
          <div>
            <h3 className="text-sm font-medium text-admin-text mb-3">
              Visible Widgets
            </h3>
            <div className="space-y-2">
              {widgets.map((widget) => (
                <label
                  key={widget.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={widget.visible}
                    onChange={() => onToggle(widget.id)}
                    className="w-4 h-4 text-admin-highlight border-gray-300 rounded focus:ring-admin-highlight"
                  />
                  <span className="text-sm text-admin-text">
                    {widgetNames[widget.type] || widget.type}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Reset Layout */}
          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-medium text-admin-text mb-2">Layout</h3>
            <p className="text-sm text-admin-textLight mb-3">
              Reset the dashboard layout to default settings
            </p>
            <Button variant="secondary" size="sm" onClick={onReset}>
              Reset Layout
            </Button>
          </div>

          {/* Info */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-xs text-admin-textLight">
              💡 Tip: You can drag and drop widgets to reorder them on the
              dashboard
            </p>
          </div>

          {/* Close Button */}
          <div className="flex justify-end pt-4">
            <Button onClick={() => setIsOpen(false)}>Done</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default WidgetSettings;
