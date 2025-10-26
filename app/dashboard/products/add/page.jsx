"use client";

// Force dynamic rendering
export const dynamic = "force-dynamic";

import { useRouter } from "next/navigation";
import { useCreateProduct } from "@/hooks/api";
import { ProductForm } from "@/components/products";

/**
 * Add Product Page
 * Create a new product with comprehensive form
 */
export default function AddProductPage() {
  const router = useRouter();
  const createProduct = useCreateProduct();

  const handleSubmit = async (formData) => {
    try {
      const response = await createProduct.mutateAsync(formData);

      alert("Product created successfully!");
      router.push(`/dashboard/products/${response.id}/edit`);
    } catch (error) {
      console.error("Failed to create product:", error);
      alert(
        error.response?.data?.message ||
          "Failed to create product. Please try again."
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <ProductForm
        onSubmit={handleSubmit}
        isLoading={createProduct.isLoading}
      />
    </div>
  );
}
