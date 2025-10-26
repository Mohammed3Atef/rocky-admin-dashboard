"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useOrders, useUpdateOrderStatus } from "@/hooks/api";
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
 * Orders List Page
 * Main orders management page with list, search, filter, and status updates
 */
export default function OrdersPage() {
  const router = useRouter();

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Pagination
  const { page, pageSize, nextPage, previousPage } = usePagination(1, 20);

  // Filters
  const { filters, updateFilter, clearFilters, hasActiveFilters } = useFilters({
    status: "",
  });

  // Fetch orders - filter out empty values
  const {
    data: orders,
    isLoading,
    error,
    refetch,
  } = useOrders({
    page,
    limit: pageSize,
    search: debouncedSearch,
    // Filter out empty status
    ...(filters.status && { status: [filters.status] }), // API expects array
  });

  // Update status mutation
  const updateOrderStatus = useUpdateOrderStatus();

  // Handle status change
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus.mutateAsync({ id: orderId, status: newStatus });
    } catch (error) {
      console.error("Failed to update order status:", error);
      alert("Failed to update order status. Please try again.");
    }
  };

  // Loading state
  if (isLoading) {
    return <LoadingState message="Loading orders..." />;
  }

  // Error state
  if (error) {
    return (
      <ErrorState
        title="Failed to load orders"
        description={error.message}
        onRetry={refetch}
      />
    );
  }

  // Empty state
  if (!orders || orders.length === 0) {
    if (hasActiveFilters || debouncedSearch) {
      return (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-admin-text">Orders</h1>
          </div>

          <Card>
            <EmptyState
              title="No orders found"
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
          <h1 className="text-3xl font-bold text-admin-text">Orders</h1>
        </div>

        <Card>
          <EmptyState
            title="No orders yet"
            description="Orders from customers will appear here"
          />
        </Card>
      </div>
    );
  }

  // Table columns
  const columns = [
    {
      key: "id",
      header: "Order ID",
      render: (value) => <span className="font-mono text-xs">#{value}</span>,
    },
    {
      key: "userId",
      header: "Customer",
      render: (value, row) => (
        <div>
          <div className="font-medium text-admin-text">User #{value}</div>
          {row.user?.email && (
            <div className="text-xs text-admin-textLight">{row.user.email}</div>
          )}
        </div>
      ),
    },
    {
      key: "total",
      header: "Total",
      render: (value) => (
        <span className="font-medium">${value?.toFixed(2) || "0.00"}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (value, row) => (
        <select
          value={value || "pending"}
          onChange={(e) => handleStatusChange(row.id, e.target.value)}
          className={`px-2 py-1 rounded text-xs font-medium border-0 focus:ring-2 focus:ring-admin-highlight ${
            value === "completed"
              ? "bg-green-100 text-green-800"
              : value === "processing"
              ? "bg-blue-100 text-blue-800"
              : value === "cancelled"
              ? "bg-red-100 text-red-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      ),
    },
    {
      key: "createdAt",
      header: "Date",
      render: (value) => (
        <span className="text-sm text-admin-textLight">
          {value ? new Date(value).toLocaleDateString() : "N/A"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      sortable: false,
      render: (value, row) => (
        <Button
          size="sm"
          variant="secondary"
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/dashboard/orders/${row.id}`);
          }}
        >
          View Details
        </Button>
      ),
    },
  ];

  const totalPages = Math.ceil((orders.total || 0) / pageSize);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-admin-text">Orders</h1>
          <p className="text-admin-textLight mt-1">
            Manage customer orders and track status
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight sm:text-sm"
            value={filters.status}
            onChange={(e) => updateFilter("status", e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="PROCESSING">Processing</option>
            <option value="MEDICAL_REVIEW">Medical Review</option>
            <option value="SHIPPED">Shipped</option>
            <option value="CANCELLED">Cancelled</option>
            <option value="REFUNDED">Refunded</option>
            <option value="FAILED">Failed</option>
          </select>
          {hasActiveFilters && (
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              Clear Filters
            </Button>
          )}
        </div>
      </Card>

      {/* Table */}
      <Card noPadding>
        <Table
          columns={columns}
          data={orders}
          onRowClick={(row) => router.push(`/dashboard/orders/${row.id}`)}
        />
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-admin-textLight">
          Showing {(page - 1) * pageSize + 1} to{" "}
          {Math.min(page * pageSize, orders.total || 0)} of {orders.total || 0}{" "}
          orders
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
