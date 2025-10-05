"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { JsonViewer } from "@/components/shared/JsonViewer";
import { GeneralTab } from "./GeneralTab";
import { DataTab } from "./DataTab";
import { ImagesTab } from "./ImagesTab";
import { CategoriesTab } from "./CategoriesTab";
import { MetadataTab } from "./MetadataTab";
import { FlowsTab } from "./FlowsTab";
import { Product } from "@/lib/types";
import { addProduct, updateProduct } from "@/lib/storage";
import { generateId, generateSlug } from "@/lib/generateId";
import { downloadJSON } from "@/lib/utils";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

interface ProductFormProps {
  initialData?: Product;
  mode: "add" | "edit";
}

type TabType =
  | "general"
  | "data"
  | "images"
  | "categories"
  | "metadata"
  | "flows";

export function ProductForm({ initialData, mode }: ProductFormProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [showPreview, setShowPreview] = useState(false);

  const form = useForm<Product>({
    defaultValues: initialData || {
      id: generateId(),
      name: "",
      slug: "",
      description: null,
      shortDescription: null,
      type: "SIMPLE",
      status: "DRAFT",
      basePrice: "0",
      salePrice: null,
      featured: false,
      virtual: false,
      downloadable: false,
      reviewsAllowed: true,
      taxStatus: "NONE",
      taxClass: null,
      shippingRequired: true,
      shippingClass: "standard",
      sku: "",
      trackInventory: true,
      stockQuantity: 0,
      lowStockThreshold: null,
      backorders: "NO",
      weight: null,
      length: null,
      width: null,
      height: null,
      metaTitle: null,
      metaDescription: null,
      totalSales: 0,
      createdAt: initialData?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      images: [],
      attributes: [],
      categories: [],
      variants: [],
      metadata: [],
    },
  });

  const onSubmit = (data: Product) => {
    try {
      // Auto-generate slug if empty
      if (!data.slug && data.name) {
        data.slug = generateSlug(data.name);
      }

      // Set timestamps
      data.updatedAt = new Date().toISOString();
      if (mode === "add") {
        data.createdAt = new Date().toISOString();
      }

      // Save to localStorage
      if (mode === "add") {
        addProduct(data);
        toast.success("Product created successfully!");
      } else {
        updateProduct(data.id, data);
        toast.success("Product updated successfully!");
      }

      // Show preview
      setShowPreview(true);
    } catch (error: any) {
      toast.error(error.message || "Failed to save product");
    }
  };

  const handleExport = () => {
    const data = form.getValues();
    const exportData = {
      products: [data],
      pagination: {
        page: 1,
        limit: 10,
        total: 1,
        pages: 1,
      },
      id_mapping: [
        {
          woo_id: "12345",
          new_id: data.id,
          type: "product",
        },
      ],
    };
    downloadJSON(exportData, `product-${data.slug || data.id}.json`);
    toast.success("Product exported!");
  };

  const tabs: { id: TabType; label: string }[] = [
    { id: "general", label: "General" },
    { id: "data", label: "Data" },
    { id: "images", label: "Images" },
    { id: "categories", label: "Categories" },
    { id: "metadata", label: "Metadata" },
    { id: "flows", label: "Flows/Popups" },
  ];

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {/* Tabs */}
      <Card>
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex gap-4 overflow-x-auto" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors",
                  activeTab === tab.id
                    ? "border-wp-blue text-wp-blue dark:text-wp-blue-light"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "general" && <GeneralTab form={form} />}
          {activeTab === "data" && <DataTab form={form} />}
          {activeTab === "images" && <ImagesTab form={form} />}
          {activeTab === "categories" && <CategoriesTab form={form} />}
          {activeTab === "metadata" && <MetadataTab form={form} />}
          {activeTab === "flows" && <FlowsTab form={form} />}
        </div>
      </Card>

      {/* Actions */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            <Button type="submit">
              {mode === "add" ? "Create Product" : "Update Product"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowPreview(!showPreview)}
            >
              {showPreview ? "Hide Preview" : "Show Preview"}
            </Button>
            <Button type="button" variant="secondary" onClick={handleExport}>
              Export JSON
            </Button>
          </div>
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.push("/admin/products")}
          >
            Cancel
          </Button>
        </div>
      </Card>

      {/* JSON Preview */}
      {showPreview && (
        <Card title="JSON Preview">
          <JsonViewer data={form.watch()} />
        </Card>
      )}
    </form>
  );
}
