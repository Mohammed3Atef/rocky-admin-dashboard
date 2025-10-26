/**
 * Products List Example
 * Demonstrates usage of React Query hooks with pagination, filtering, and search
 */

"use client";

import { useState } from "react";
import { useProducts, useDeleteProduct, useSearchProducts } from "@/hooks/api";
import { usePagination } from "@/hooks/usePagination";
import { useFilters } from "@/hooks/useFilters";
import { useDebounce } from "@/hooks/useDebounce";
import {
  Table,
  Button,
  Input,
  LoadingState,
  ErrorState,
  EmptyState,
} from "@/components/ui";

/**
 * Example component showing products with all query features
 */
export default function ProductsListExample() {
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Pagination
  const { page, pageSize, nextPage, previousPage, goToPage, changePageSize } =
    usePagination(1, 10);

  // Filters
  const { filters, updateFilter, clearFilters, hasActiveFilters } = useFilters({
    category: "",
    minPrice: "",
    maxPrice: "",
    status: "",
  });

  // Fetch products with filters and pagination
  const {
    data: products,
    isLoading,
    error,
    refetch,
  } = useProducts({
    page,
    limit: pageSize,
    search: debouncedSearch,
    ...filters,
  });

  // Delete product mutation
  const deleteProduct = useDeleteProduct();

  // Search query (separate from filtered list)
  const { data: searchResults } = useSearchProducts(debouncedSearch, {
    enabled: debouncedSearch.length > 2,
  });

  // Handle delete
  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct.mutateAsync(id);
        // Success handled by React Query cache invalidation
      } catch (error) {
        console.error("Failed to delete:", error);
      }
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
  if (!products?.data || products.data.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description={
          hasActiveFilters
            ? "Try adjusting your filters"
            : "Get started by adding your first product"
        }
        action={
          hasActiveFilters ? (
            <Button onClick={clearFilters}>Clear Filters</Button>
          ) : (
            <Button
              onClick={() => (window.location.href = "/dashboard/products/add")}
            >
              Add Product
            </Button>
          )
        }
      />
    );
  }

  // Table columns
  const columns = [
    { key: "id", header: "ID" },
    { key: "name", header: "Name" },
    {
      key: "price",
      header: "Price",
      render: (value) => `$${value?.toFixed(2) || 0}`,
    },
    {
      key: "category",
      header: "Category",
      render: (value) => value?.name || "N/A",
    },
    {
      key: "status",
      header: "Status",
      render: (value) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            value === "active"
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {value}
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
            onClick={() =>
              (window.location.href = `/dashboard/products/${row.id}/edit`)
            }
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
        <h1 className="text-2xl font-bold text-admin-text">Products</h1>
        <Button
          onClick={() => (window.location.href = "/dashboard/products/add")}
        >
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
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
        {hasActiveFilters && (
          <Button variant="secondary" onClick={clearFilters}>
            Clear Filters
          </Button>
        )}
      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={products.data}
        onRowClick={(row) => console.log("Row clicked:", row)}
      />

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-admin-textLight">
          Showing {(page - 1) * pageSize + 1} to{" "}
          {Math.min(page * pageSize, products.total || 0)} of{" "}
          {products.total || 0} results
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={previousPage}
            disabled={page === 1}
          >
            Previous
          </Button>
          <Button
            variant="secondary"
            onClick={nextPage}
            disabled={page * pageSize >= (products.total || 0)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
