"use client";

import { Input } from "@/components/ui";
import { FormSection, FormField } from "../ProductFormTabs";

/**
 * SEO Tab - Search Engine Optimization
 */
export function SEOTab({ formData, onChange, errors }) {
  const metaTitleLength = (formData.metaTitle || "").length;
  const metaDescriptionLength = (formData.metaDescription || "").length;

  return (
    <div className="space-y-6">
      <FormSection
        title="Search Engine Optimization"
        description="Optimize how this product appears in search results"
      >
        <FormField
          label="Meta Title"
          error={errors?.metaTitle}
          helpText={`${metaTitleLength}/60 characters (optimal: 50-60)`}
        >
          <Input
            name="metaTitle"
            value={formData.metaTitle || ""}
            onChange={(e) => onChange("metaTitle", e.target.value)}
            placeholder={formData.name || "Product title for search engines"}
            maxLength={60}
          />
          {metaTitleLength > 60 && (
            <p className="text-sm text-yellow-600">
              Title may be truncated in search results
            </p>
          )}
        </FormField>

        <FormField
          label="Meta Description"
          error={errors?.metaDescription}
          helpText={`${metaDescriptionLength}/160 characters (optimal: 150-160)`}
        >
          <textarea
            name="metaDescription"
            value={formData.metaDescription || ""}
            onChange={(e) => onChange("metaDescription", e.target.value)}
            rows={3}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight"
            placeholder={
              formData.shortDescription ||
              "Brief description for search engine results"
            }
            maxLength={160}
          />
          {metaDescriptionLength > 160 && (
            <p className="text-sm text-yellow-600">
              Description may be truncated in search results
            </p>
          )}
        </FormField>

        <FormField
          label="URL Slug"
          error={errors?.slug}
          helpText="The URL-friendly version of the product name"
        >
          <div className="flex items-center">
            <span className="text-sm text-admin-textLight mr-2">
              /products/
            </span>
            <Input
              name="slug"
              value={formData.slug || ""}
              onChange={(e) => onChange("slug", e.target.value)}
              placeholder={
                formData.name?.toLowerCase().replace(/\s+/g, "-") ||
                "product-slug"
              }
              className="flex-1"
            />
          </div>
        </FormField>
      </FormSection>

      {/* SEO Preview */}
      <FormSection title="Search Engine Preview">
        <div className="border border-gray-300 rounded-lg p-4 bg-white">
          <div className="text-sm text-gray-600 mb-2">
            www.example.com › products › {formData.slug || "product-slug"}
          </div>
          <h3 className="text-xl text-blue-600 hover:underline cursor-pointer mb-2">
            {formData.metaTitle || formData.name || "Product Title"}
          </h3>
          <p className="text-sm text-gray-600">
            {formData.metaDescription ||
              formData.shortDescription ||
              formData.description ||
              "Product description will appear here in search results."}
          </p>
        </div>
        <p className="text-xs text-admin-textLight mt-2">
          This is an approximate preview. Actual search results may vary.
        </p>
      </FormSection>
    </div>
  );
}
