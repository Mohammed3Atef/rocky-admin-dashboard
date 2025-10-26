"use client";

import { Input } from "@/components/ui";
import { FormSection, FormField } from "../ProductFormTabs";

/**
 * General Tab - Basic Product Information
 */
export function GeneralTab({ formData, onChange, errors }) {
  const productTypes = [
    { value: "SIMPLE", label: "Simple Product" },
    { value: "VARIABLE", label: "Variable Product" },
    { value: "SUBSCRIPTION", label: "Subscription Product" },
    {
      value: "VARIABLE_SUBSCRIPTION",
      label: "Variable Subscription Product",
    },
  ];

  const statuses = [
    { value: "DRAFT", label: "Draft" },
    { value: "PUBLISHED", label: "Published" },
    { value: "ARCHIVED", label: "Archived" },
  ];

  return (
    <div className="space-y-6">
      <FormSection
        title="Basic Information"
        description="Enter the core details about your product"
      >
        <FormField label="Product Name" required error={errors?.name}>
          <Input
            name="name"
            value={formData.name || ""}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="e.g., Sildenafil"
          />
        </FormField>

        <FormField label="SKU (Stock Keeping Unit)" error={errors?.sku}>
          <Input
            name="sku"
            value={formData.sku || ""}
            onChange={(e) => onChange("sku", e.target.value)}
            placeholder="e.g., ED227G"
            helpText="Unique identifier for inventory management"
          />
        </FormField>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Product Type" required error={errors?.type}>
            <select
              value={formData.type || "SIMPLE"}
              onChange={(e) => onChange("type", e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight"
            >
              {productTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Status" required error={errors?.status}>
            <select
              value={formData.status || "DRAFT"}
              onChange={(e) => onChange("status", e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight"
            >
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </FormSection>

      <FormSection title="Description">
        <FormField
          label="Short Description"
          error={errors?.shortDescription}
          helpText="Brief one-liner about the product"
        >
          <Input
            name="shortDescription"
            value={formData.shortDescription || ""}
            onChange={(e) => onChange("shortDescription", e.target.value)}
            placeholder="e.g., FDA-approved ED medication"
          />
        </FormField>

        <FormField
          label="Full Description"
          error={errors?.description}
          helpText="Detailed product description"
        >
          <textarea
            name="description"
            value={formData.description || ""}
            onChange={(e) => onChange("description", e.target.value)}
            rows={6}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight"
            placeholder="Detailed product description..."
          />
        </FormField>
      </FormSection>

      <FormSection title="Product Features">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.featured || false}
              onChange={(e) => onChange("featured", e.target.checked)}
              className="rounded border-gray-300 text-admin-highlight focus:ring-admin-highlight"
            />
            <span className="text-sm text-admin-text">Featured Product</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.virtual || false}
              onChange={(e) => onChange("virtual", e.target.checked)}
              className="rounded border-gray-300 text-admin-highlight focus:ring-admin-highlight"
            />
            <span className="text-sm text-admin-text">Virtual Product</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.downloadable || false}
              onChange={(e) => onChange("downloadable", e.target.checked)}
              className="rounded border-gray-300 text-admin-highlight focus:ring-admin-highlight"
            />
            <span className="text-sm text-admin-text">Downloadable</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.reviewsAllowed || false}
              onChange={(e) => onChange("reviewsAllowed", e.target.checked)}
              className="rounded border-gray-300 text-admin-highlight focus:ring-admin-highlight"
            />
            <span className="text-sm text-admin-text">Allow Reviews</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.shippingRequired || false}
              onChange={(e) => onChange("shippingRequired", e.target.checked)}
              className="rounded border-gray-300 text-admin-highlight focus:ring-admin-highlight"
            />
            <span className="text-sm text-admin-text">Requires Shipping</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.trackInventory || false}
              onChange={(e) => onChange("trackInventory", e.target.checked)}
              className="rounded border-gray-300 text-admin-highlight focus:ring-admin-highlight"
            />
            <span className="text-sm text-admin-text">Track Inventory</span>
          </label>
        </div>
      </FormSection>
    </div>
  );
}
