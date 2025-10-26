"use client";

import { Input } from "@/components/ui";
import { FormSection, FormField } from "../ProductFormTabs";

/**
 * Pricing & Inventory Tab
 */
export function PricingTab({ formData, onChange, errors }) {
  const taxStatuses = [
    { value: "NONE", label: "None" },
    { value: "TAXABLE", label: "Taxable" },
    { value: "EXEMPT", label: "Tax Exempt" },
  ];

  const backorderOptions = [
    { value: "NO", label: "Do not allow" },
    { value: "NOTIFY", label: "Allow, but notify customer" },
    { value: "YES", label: "Allow" },
  ];

  return (
    <div className="space-y-6">
      <FormSection title="Pricing">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Base Price ($)" required error={errors?.basePrice}>
            <Input
              type="number"
              name="basePrice"
              value={formData.basePrice || ""}
              onChange={(e) => onChange("basePrice", e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
            />
          </FormField>

          <FormField
            label="Sale Price ($)"
            error={errors?.salePrice}
            helpText="Leave empty if not on sale"
          >
            <Input
              type="number"
              name="salePrice"
              value={formData.salePrice || ""}
              onChange={(e) => onChange("salePrice", e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Tax Status" error={errors?.taxStatus}>
            <select
              value={formData.taxStatus || "NONE"}
              onChange={(e) => onChange("taxStatus", e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight"
            >
              {taxStatuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Tax Class" error={errors?.taxClass}>
            <Input
              name="taxClass"
              value={formData.taxClass || ""}
              onChange={(e) => onChange("taxClass", e.target.value)}
              placeholder="standard, reduced, zero"
            />
          </FormField>
        </div>
      </FormSection>

      <FormSection title="Inventory Management">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            label="Stock Quantity"
            error={errors?.stockQuantity}
            helpText="Current stock level"
          >
            <Input
              type="number"
              name="stockQuantity"
              value={formData.stockQuantity || ""}
              onChange={(e) => onChange("stockQuantity", e.target.value)}
              placeholder="0"
              min="0"
              disabled={!formData.trackInventory}
            />
          </FormField>

          <FormField
            label="Low Stock Threshold"
            error={errors?.lowStockThreshold}
            helpText="Alert when stock is low"
          >
            <Input
              type="number"
              name="lowStockThreshold"
              value={formData.lowStockThreshold || ""}
              onChange={(e) => onChange("lowStockThreshold", e.target.value)}
              placeholder="10"
              min="0"
            />
          </FormField>

          <FormField label="Backorders" error={errors?.backorders}>
            <select
              value={formData.backorders || "NO"}
              onChange={(e) => onChange("backorders", e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight"
            >
              {backorderOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </FormSection>

      <FormSection title="Dimensions & Weight">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <FormField
            label="Weight (kg)"
            error={errors?.weight}
            helpText="Product weight"
          >
            <Input
              type="number"
              name="weight"
              value={formData.weight || ""}
              onChange={(e) => onChange("weight", e.target.value)}
              placeholder="0.0"
              min="0"
              step="0.1"
            />
          </FormField>

          <FormField
            label="Length (cm)"
            error={errors?.length}
            helpText="Package length"
          >
            <Input
              type="number"
              name="length"
              value={formData.length || ""}
              onChange={(e) => onChange("length", e.target.value)}
              placeholder="0.0"
              min="0"
              step="0.1"
            />
          </FormField>

          <FormField
            label="Width (cm)"
            error={errors?.width}
            helpText="Package width"
          >
            <Input
              type="number"
              name="width"
              value={formData.width || ""}
              onChange={(e) => onChange("width", e.target.value)}
              placeholder="0.0"
              min="0"
              step="0.1"
            />
          </FormField>

          <FormField
            label="Height (cm)"
            error={errors?.height}
            helpText="Package height"
          >
            <Input
              type="number"
              name="height"
              value={formData.height || ""}
              onChange={(e) => onChange("height", e.target.value)}
              placeholder="0.0"
              min="0"
              step="0.1"
            />
          </FormField>
        </div>
      </FormSection>
    </div>
  );
}
