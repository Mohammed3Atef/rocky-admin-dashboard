"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { Input, Select } from "@/components/shared/FormInput";
import { getProducts, deleteProduct } from "@/lib/storage";
import { Product } from "@/lib/types";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { formatCurrency, formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchQuery, filterType, filterStatus]);

  const loadProducts = () => {
    const loadedProducts = getProducts();
    setProducts(loadedProducts);
  };

  const filterProducts = () => {
    let filtered = [...products];

    // Search
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.sku.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Type filter
    if (filterType !== "ALL") {
      filtered = filtered.filter((p) => p.type === filterType);
    }

    // Status filter
    if (filterStatus !== "ALL") {
      filtered = filtered.filter((p) => p.status === filterStatus);
    }

    setFilteredProducts(filtered);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteProduct(id);
      loadProducts();
      toast.success("Product deleted successfully!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Products
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your product catalog
          </p>
        </div>
        <Link href="/admin/products/add">
          <Button className="gap-2">
            <PlusIcon className="h-5 w-5" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-wp-blue dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>
          <Select
            options={[
              { value: "ALL", label: "All Types" },
              { value: "SIMPLE", label: "Simple" },
              { value: "VARIABLE", label: "Variable" },
              { value: "SUBSCRIPTION", label: "Subscription" },
              {
                value: "VARIABLE_SUBSCRIPTION",
                label: "Variable Subscription",
              },
            ]}
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          />
          <Select
            options={[
              { value: "ALL", label: "All Status" },
              { value: "PUBLISHED", label: "Published" },
              { value: "DRAFT", label: "Draft" },
              { value: "ARCHIVED", label: "Archived" },
            ]}
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          />
        </div>
      </Card>

      {/* Products Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="wp-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>SKU</th>
                <th>Type</th>
                <th>Status</th>
                <th>Price (CAD)</th>
                <th>Stock</th>
                <th>Sales</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-12">
                    <p className="text-gray-500 dark:text-gray-400">
                      No products found. Create your first product!
                    </p>
                    <Link href="/admin/products/add">
                      <Button className="mt-4">
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Add Product
                      </Button>
                    </Link>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <td>
                      {product.images[0] ? (
                        <img
                          src={product.images[0].url}
                          alt={product.name}
                          className="w-12 h-12 rounded object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      )}
                    </td>
                    <td>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {product.name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {product.slug}
                        </p>
                      </div>
                    </td>
                    <td>
                      <span className="text-sm font-mono">{product.sku}</span>
                    </td>
                    <td>
                      <span className="text-sm">{product.type}</span>
                    </td>
                    <td>
                      <span
                        className={`wp-badge ${
                          product.status === "PUBLISHED"
                            ? "wp-badge-published"
                            : product.status === "DRAFT"
                            ? "wp-badge-draft"
                            : "wp-badge-archived"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td>
                      <div>
                        <p className="font-medium">
                          {formatCurrency(product.basePrice, "CAD")}
                        </p>
                        {product.salePrice && (
                          <p className="text-sm text-green-600 dark:text-green-400">
                            Sale: {formatCurrency(product.salePrice, "CAD")}
                          </p>
                        )}
                      </div>
                    </td>
                    <td>
                      <span
                        className={
                          product.stockQuantity < 10
                            ? "text-red-600 dark:text-red-400"
                            : "text-gray-900 dark:text-white"
                        }
                      >
                        {product.stockQuantity}
                      </span>
                    </td>
                    <td>{product.totalSales.toLocaleString()}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/products/${product.id}/edit`}>
                          <Button size="sm" variant="ghost">
                            <PencilIcon className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(product.id, product.name)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Stats */}
      {filteredProducts.length > 0 && (
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      )}
    </div>
  );
}
