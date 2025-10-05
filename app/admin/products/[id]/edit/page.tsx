"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ProductForm } from "@/components/admin/products/ProductForm";
import { getProductById } from "@/lib/storage";
import { Product } from "@/lib/types";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = params.id as string;
    const foundProduct = getProductById(id);

    if (!foundProduct) {
      router.push("/admin/products");
      return;
    }

    setProduct(foundProduct);
    setLoading(false);
  }, [params.id, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-wp-blue"></div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/products"
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Edit Product: {product.name}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Update product information
          </p>
        </div>
      </div>

      {/* Form */}
      <ProductForm mode="edit" initialData={product} />
    </div>
  );
}
