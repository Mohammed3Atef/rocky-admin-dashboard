"use client";

import { useState } from "react";
import { Button, Card } from "@/components/ui";

/**
 * Product Form Tabs Component
 * Multi-tab interface for complex product forms
 */
export function ProductFormTabs({ activeTab, onTabChange, children }) {
  const tabs = [
    { id: "general", label: "General", icon: "📝" },
    { id: "pricing", label: "Pricing & Inventory", icon: "💰" },
    { id: "images", label: "Images", icon: "🖼️" },
    { id: "attributes", label: "Attributes & Variants", icon: "🎨" },
    { id: "categories", label: "Categories", icon: "📁" },
    { id: "metadata", label: "Metadata & FAQs", icon: "ℹ️" },
    { id: "shipping", label: "Shipping", icon: "📦" },
    { id: "seo", label: "SEO", icon: "🔍" },
  ];

  return (
    <div className="space-y-6">
      {/* Tabs Navigation */}
      <Card noPadding>
        <div className="flex overflow-x-auto border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                flex-shrink-0 px-6 py-4 text-sm font-medium transition-colors
                ${
                  activeTab === tab.id
                    ? "border-b-2 border-admin-highlight text-admin-highlight bg-blue-50"
                    : "text-admin-textLight hover:text-admin-text hover:bg-gray-50"
                }
              `}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Tab Content */}
      {children}
    </div>
  );
}

/**
 * Form Section Component
 * Reusable section wrapper for form groups
 */
export function FormSection({ title, description, children }) {
  return (
    <div className="space-y-4">
      {(title || description) && (
        <div className="border-b border-gray-200 pb-4">
          {title && (
            <h3 className="text-lg font-semibold text-admin-text">{title}</h3>
          )}
          {description && (
            <p className="text-sm text-admin-textLight mt-1">{description}</p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

/**
 * Form Field Component
 * Reusable field wrapper with label and error
 */
export function FormField({ label, error, required, children, helpText }) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-admin-text">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {children}
      {helpText && <p className="text-xs text-admin-textLight">{helpText}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
