"use client";

import { Input } from "@/components/ui";
import { FormSection, FormField } from "../ProductFormTabs";

/**
 * Shipping Tab - Shipping Configuration
 */
export function ShippingTab({ formData, onChange, errors }) {
  return (
    <div className="space-y-6">
      <FormSection
        title="Shipping Settings"
        description="Configure shipping options for this product"
      >
        <FormField label="Shipping Class" error={errors?.shippingClass}>
          <Input
            name="shippingClass"
            value={formData.shippingClass || ""}
            onChange={(e) => onChange("shippingClass", e.target.value)}
            placeholder="e.g., prescriptions, standard, express"
            helpText="Group products by shipping requirements"
          />
        </FormField>

        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-medium text-admin-text mb-2">Shipping Status</h4>
          <p className="text-sm text-admin-textLight">
            {formData.shippingRequired
              ? "✓ This product requires shipping"
              : "✗ This product does not require shipping (virtual/downloadable)"}
          </p>
          <p className="text-sm text-admin-textLight mt-2">
            Change this setting in the <strong>General</strong> tab under
            &quot;Product Features&quot;.
          </p>
        </div>

        {formData.shippingRequired && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <FormField label="Weight (kg)" error={errors?.weight}>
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

              <FormField label="Length (cm)" error={errors?.length}>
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

              <FormField label="Width (cm)" error={errors?.width}>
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

              <FormField label="Height (cm)" error={errors?.height}>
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

            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-medium text-admin-text mb-2">
                Calculated Volume
              </h4>
              {formData.length && formData.width && formData.height ? (
                <p className="text-sm text-admin-textLight">
                  {(formData.length * formData.width * formData.height).toFixed(
                    2
                  )}{" "}
                  cm³
                </p>
              ) : (
                <p className="text-sm text-admin-textLight">
                  Enter dimensions to calculate volume
                </p>
              )}
            </div>
          </>
        )}
      </FormSection>
    </div>
  );
}
