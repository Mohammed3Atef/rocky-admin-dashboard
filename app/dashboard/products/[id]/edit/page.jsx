"use client";

// Force dynamic rendering
export const dynamic = "force-dynamic";

import { useRouter } from "next/navigation";
import { useProduct, useUpdateProduct } from "@/hooks/api";
import { ProductForm } from "@/components/products";
import { LoadingState, ErrorState } from "@/components/ui";

/**
 * Edit Product Page
 * Edit an existing product with comprehensive form
 */
export default function EditProductPage({ params }) {
  const router = useRouter();
  const productId = params.id;

  const { data: product, isLoading, error, refetch } = useProduct(productId);
  const updateProduct = useUpdateProduct();

  const handleSubmit = async (formData) => {
    try {
      await updateProduct.mutateAsync({
        id: productId,
        data: formData,
      });

      alert("Product updated successfully!");
      router.push("/dashboard/products");
    } catch (error) {
      console.error("Failed to update product:", error);
      alert(
        error.response?.data?.message ||
          "Failed to update product. Please try again."
      );
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <LoadingState message="Loading product..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <ErrorState
          title="Failed to load product"
          description={error.message}
          onRetry={refetch}
        />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <ErrorState
          title="Product not found"
          description="The product you're looking for doesn't exist or has been deleted."
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <ProductForm
        initialData={product}
        onSubmit={handleSubmit}
        isLoading={updateProduct.isLoading}
      />
    </div>
  );
}
