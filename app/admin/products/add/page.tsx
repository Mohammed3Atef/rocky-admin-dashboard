"use client";

import { ProductForm } from "@/components/admin/products/ProductForm";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default function AddProductPage() {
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
            Add New Product
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Create a new product in your catalog
          </p>
        </div>
      </div>

      {/* Form */}
      <ProductForm mode="add" />
    </div>
  );
}
