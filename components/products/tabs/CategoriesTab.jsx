"use client";

import { useCategories } from "@/hooks/api";
import { LoadingState } from "@/components/ui";
import { FormSection, FormField } from "../ProductFormTabs";

/**
 * Categories Tab - Product Category Assignment
 */
export function CategoriesTab({ formData, onChange, errors }) {
  const { data: categoriesList, isLoading } = useCategories();
  const selectedCategoryIds =
    formData.categories?.map((c) => c.categoryId) || [];

  const handleCategoryToggle = (categoryId) => {
    const isSelected = selectedCategoryIds.includes(categoryId);

    if (isSelected) {
      // Remove category
      onChange(
        "categories",
        formData.categories.filter((c) => c.categoryId !== categoryId)
      );
    } else {
      // Add category
      const newCategories = [
        ...(formData.categories || []),
        {
          categoryId,
          productId: formData.id || "temp",
        },
      ];
      onChange("categories", newCategories);
    }
  };

  if (isLoading) {
    return <LoadingState message="Loading categories..." />;
  }

  const categories = categoriesList || [];

  return (
    <div className="space-y-6">
      <FormSection
        title="Product Categories"
        description="Select one or more categories for this product"
      >
        <FormField error={errors?.categories}>
          {categories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((category) => (
                <label
                  key={category.id}
                  className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategoryIds.includes(category.id)}
                    onChange={() => handleCategoryToggle(category.id)}
                    className="mt-0.5 rounded border-gray-300 text-admin-highlight focus:ring-admin-highlight"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-admin-text">
                      {category.name}
                    </div>
                    {category.description && (
                      <div className="text-sm text-admin-textLight mt-1">
                        {category.description}
                      </div>
                    )}
                    {category._count?.products !== undefined && (
                      <div className="text-xs text-admin-textLight mt-1">
                        {category._count.products} products
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-sm text-admin-textLight">
                No categories available. Create categories first.
              </p>
            </div>
          )}
        </FormField>

        {/* Selected Categories Summary */}
        {selectedCategoryIds.length > 0 && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h4 className="text-sm font-medium text-admin-text mb-2">
              Selected Categories ({selectedCategoryIds.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedCategoryIds.map((catId) => {
                const category = categories.find((c) => c.id === catId);
                return category ? (
                  <span
                    key={catId}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-admin-highlight text-white"
                  >
                    {category.name}
                  </span>
                ) : null;
              })}
            </div>
          </div>
        )}
      </FormSection>
    </div>
  );
}
