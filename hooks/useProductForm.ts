import { useForm } from "react-hook-form";
import { Product } from "@/lib/types";
import { generateId, generateSlug } from "@/lib/generateId";

export function useProductForm(defaultValues?: Partial<Product>) {
  const form = useForm<Partial<Product>>({
    defaultValues: defaultValues || {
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
      images: [],
      attributes: [],
      categories: [],
      variants: [],
      metadata: [],
    },
  });

  const generateProductFromForm = (data: Partial<Product>): Product => {
    const now = new Date().toISOString();
    const id = defaultValues?.id || generateId();

    return {
      ...data,
      id,
      slug: data.slug || generateSlug(data.name || ""),
      createdAt: defaultValues?.createdAt || now,
      updatedAt: now,
      deletedAt: null,
    } as Product;
  };

  return {
    form,
    generateProductFromForm,
  };
}
