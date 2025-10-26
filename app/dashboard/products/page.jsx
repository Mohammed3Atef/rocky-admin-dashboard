"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProducts, useDeleteProduct } from "@/hooks/api";
import { usePagination } from "@/hooks/usePagination";
import { useFilters } from "@/hooks/useFilters";
import { useDebounce } from "@/hooks/useDebounce";
import {
  Table,
  Button,
  Input,
  Card,
  LoadingState,
  ErrorState,
  EmptyState,
} from "@/components/ui";

/**
 * Products List Page
 * Main products management page with list, search, filter, and actions
 */
export default function ProductsPage() {
  const router = useRouter();

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Pagination
  const { page, pageSize, nextPage, previousPage } = usePagination(1, 20);

  // Filters
  const { filters, updateFilter, clearFilters, hasActiveFilters } = useFilters({
    status: "",
    categoryId: "",
    minPrice: "",
    maxPrice: "",
  });

  // Fetch products - filter out empty values
  const {
    data: products,
    isLoading,
    error,
    refetch,
  } = useProducts({
    page,
    limit: pageSize,
    search: debouncedSearch,
    // Filter out empty string values
    ...(filters.status && { status: filters.status }),
    ...(filters.categoryId && { categoryId: filters.categoryId }),
    ...(filters.minPrice && { minPrice: Number(filters.minPrice) }),
    ...(filters.maxPrice && { maxPrice: Number(filters.maxPrice) }),
  });

  // Calculate total pages
  const totalPages = products?.pagination?.pages || 1;

  // Delete mutation
  const deleteProduct = useDeleteProduct();

  // Handle delete
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await deleteProduct.mutateAsync(id);
    } catch (error) {
      console.error("Failed to delete product:", error);
      alert("Failed to delete product. Please try again.");
    }
  };

  // Loading state
  if (isLoading) {
    return <LoadingState message="Loading products..." />;
  }

  // Error state
  if (error) {
    return (
      <ErrorState
        title="Failed to load products"
        description={error.message}
        onRetry={refetch}
      />
    );
  }

  // Empty state
  if (!products?.products || products.products.length === 0) {
    if (hasActiveFilters || debouncedSearch) {
      return (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-admin-text">Products</h1>
            <Button onClick={() => router.push("/dashboard/products/add")}>
              Add Product
            </Button>
          </div>

          <Card>
            <EmptyState
              title="No products found"
              description="Try adjusting your search or filters"
              action={
                <Button variant="secondary" onClick={clearFilters}>
                  Clear Filters
                </Button>
              }
            />
          </Card>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-admin-text">Products</h1>
        </div>

        <Card>
          <EmptyState
            title="No products yet"
            description="Get started by adding your first product"
            action={
              <Button onClick={() => router.push("/dashboard/products/add")}>
                Add Product
              </Button>
            }
          />
        </Card>
      </div>
    );
  }

  // Table columns
  const columns = [
    {
      key: "id",
      header: "ID",
      render: (value) => <span className="font-mono text-xs">#{value}</span>,
    },
    {
      key: "name",
      header: "Product Name",
      render: (value) => (
        <span className="font-medium text-admin-text">{value}</span>
      ),
    },
    {
      key: "price",
      header: "Price",
      render: (value) => (
        <span className="font-medium">${value?.toFixed(2) || "0.00"}</span>
      ),
    },
    {
      key: "stock",
      header: "Stock",
      render: (value) => (
        <span
          className={
            value < 10 ? "text-red-600 font-medium" : "text-admin-text"
          }
        >
          {value || 0}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (value) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "active"
              ? "bg-green-100 text-green-800"
              : value === "draft"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {value || "inactive"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      sortable: false,
      render: (value, row) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => router.push(`/dashboard/products/${row.id}/edit`)}
          >
            Edit
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => handleDelete(row.id)}
            loading={deleteProduct.isLoading}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-admin-text">Products</h1>
          <p className="text-admin-textLight mt-1">
            Manage your product catalog
          </p>
        </div>
        <Button onClick={() => router.push("/dashboard/products/add")}>
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight sm:text-sm"
            value={filters.status}
            onChange={(e) => updateFilter("status", e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
            <option value="ARCHIVED">Archived</option>
          </select>
          <Input
            placeholder="Min Price"
            type="number"
            value={filters.minPrice}
            onChange={(e) => updateFilter("minPrice", e.target.value)}
          />
          <Input
            placeholder="Max Price"
            type="number"
            value={filters.maxPrice}
            onChange={(e) => updateFilter("maxPrice", e.target.value)}
          />
        </div>
        {hasActiveFilters && (
          <div className="mt-4">
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        )}
      </Card>

      {/* Table */}
      <Card noPadding>
        <Table
          columns={columns}
          data={products.products}
          onRowClick={(row) =>
            router.push(`/dashboard/products/${row.id}/edit`)
          }
        />
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-admin-textLight">
          Showing {(page - 1) * pageSize + 1} to{" "}
          {Math.min(page * pageSize, products.pagination?.total || 0)} of{" "}
          {products.pagination?.total || 0} products
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={previousPage}
            disabled={page === 1}
          >
            Previous
          </Button>
          <span className="px-3 py-1 text-sm text-admin-text">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            onClick={nextPage}
            disabled={page >= totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
