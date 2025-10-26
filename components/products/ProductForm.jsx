"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card } from "@/components/ui";
import { ProductFormTabs } from "./ProductFormTabs";
import { GeneralTab } from "./tabs/GeneralTab";
import { PricingTab } from "./tabs/PricingTab";
import { ImagesTab } from "./tabs/ImagesTab";
import { AttributesTab } from "./tabs/AttributesTab";
import { CategoriesTab } from "./tabs/CategoriesTab";
import { MetadataTab } from "./tabs/MetadataTab";
import { ShippingTab } from "./tabs/ShippingTab";
import { SEOTab } from "./tabs/SEOTab";

/**
 * Main Product Form Component
 * Comprehensive multi-tab form for creating/editing products
 */
export function ProductForm({ initialData = {}, onSubmit, isLoading = false }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("general");
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    slug: "",
    description: "",
    shortDescription: "",
    type: "SIMPLE",
    status: "DRAFT",
    basePrice: "",
    salePrice: "",
    featured: false,
    virtual: false,
    downloadable: false,
    reviewsAllowed: false,
    taxStatus: "NONE",
    taxClass: "",
    shippingRequired: false,
    shippingClass: "",
    trackInventory: false,
    stockQuantity: "",
    lowStockThreshold: "",
    backorders: "NO",
    weight: "",
    length: "",
    width: "",
    height: "",
    metaTitle: "",
    metaDescription: "",
    images: [],
    attributes: [],
    categories: [],
    metadata: [],
    ...initialData,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name?.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!formData.basePrice || parseFloat(formData.basePrice) < 0) {
      newErrors.basePrice = "Valid base price is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      // Switch to the first tab with errors
      const errorFields = Object.keys(errors);
      if (
        errorFields.some((f) => ["name", "sku", "type", "status"].includes(f))
      ) {
        setActiveTab("general");
      } else if (
        errorFields.some((f) => ["basePrice", "stockQuantity"].includes(f))
      ) {
        setActiveTab("pricing");
      }
      return;
    }

    // Format data for API
    const formattedData = {
      ...formData,
      basePrice: formData.basePrice ? String(formData.basePrice) : null,
      salePrice: formData.salePrice ? String(formData.salePrice) : null,
      stockQuantity: formData.stockQuantity
        ? parseInt(formData.stockQuantity)
        : 0,
      lowStockThreshold: formData.lowStockThreshold
        ? parseInt(formData.lowStockThreshold)
        : null,
      weight: formData.weight ? parseFloat(formData.weight) : null,
      length: formData.length ? parseFloat(formData.length) : null,
      width: formData.width ? parseFloat(formData.width) : null,
      height: formData.height ? parseFloat(formData.height) : null,
    };

    await onSubmit(formattedData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Progress/Save Bar */}
      <Card>
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-admin-text">
              {initialData?.id ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-sm text-admin-textLight mt-1">
              {formData.name || "Untitled Product"}
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.push("/dashboard/products")}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                handleChange("status", "DRAFT");
                setTimeout(() => handleSubmit({ preventDefault: () => {} }), 0);
              }}
              disabled={isLoading}
            >
              Save as Draft
            </Button>
            <Button type="submit" loading={isLoading} disabled={isLoading}>
              {initialData?.id ? "Update Product" : "Publish Product"}
            </Button>
          </div>
        </div>
      </Card>

      {/* Tab Navigation & Content */}
      <ProductFormTabs activeTab={activeTab} onTabChange={setActiveTab}>
        <Card>
          {activeTab === "general" && (
            <GeneralTab
              formData={formData}
              onChange={handleChange}
              errors={errors}
            />
          )}
          {activeTab === "pricing" && (
            <PricingTab
              formData={formData}
              onChange={handleChange}
              errors={errors}
            />
          )}
          {activeTab === "images" && (
            <ImagesTab
              formData={formData}
              onChange={handleChange}
              errors={errors}
            />
          )}
          {activeTab === "attributes" && (
            <AttributesTab
              formData={formData}
              onChange={handleChange}
              errors={errors}
            />
          )}
          {activeTab === "categories" && (
            <CategoriesTab
              formData={formData}
              onChange={handleChange}
              errors={errors}
            />
          )}
          {activeTab === "metadata" && (
            <MetadataTab
              formData={formData}
              onChange={handleChange}
              errors={errors}
            />
          )}
          {activeTab === "shipping" && (
            <ShippingTab
              formData={formData}
              onChange={handleChange}
              errors={errors}
            />
          )}
          {activeTab === "seo" && (
            <SEOTab
              formData={formData}
              onChange={handleChange}
              errors={errors}
            />
          )}
        </Card>
      </ProductFormTabs>

      {/* Errors Summary */}
      {Object.keys(errors).length > 0 && (
        <Card>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h3 className="font-semibold text-red-800 mb-2">
              Please fix the following errors:
            </h3>
            <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
              {Object.entries(errors).map(([field, error]) => (
                <li key={field}>{error}</li>
              ))}
            </ul>
          </div>
        </Card>
      )}
    </form>
  );
}
