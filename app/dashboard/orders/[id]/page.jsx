"use client";

export const dynamic = "force-dynamic";

import { useRouter } from "next/navigation";
import { useOrder, useUpdateOrderStatus } from "@/hooks/api";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  LoadingState,
  ErrorState,
} from "@/components/ui";

/**
 * Order Detail Page
 * View and manage individual order details
 */
export default function OrderDetailPage({ params }) {
  const router = useRouter();
  const orderId = params.id;

  // Fetch order
  const { data: order, isLoading, error } = useOrder(orderId);

  // Update status mutation
  const updateOrderStatus = useUpdateOrderStatus();

  // Handle status change
  const handleStatusChange = async (newStatus) => {
    try {
      await updateOrderStatus.mutateAsync({ id: orderId, status: newStatus });
    } catch (error) {
      console.error("Failed to update order status:", error);
      alert("Failed to update order status. Please try again.");
    }
  };

  // Loading state
  if (isLoading) {
    return <LoadingState message="Loading order..." />;
  }

  // Error state
  if (error) {
    return (
      <ErrorState
        title="Failed to load order"
        description={error.message}
        action={
          <Button onClick={() => router.push("/dashboard/orders")}>
            Back to Orders
          </Button>
        }
      />
    );
  }

  if (!order) {
    return (
      <ErrorState
        title="Order not found"
        description="The order you're looking for doesn't exist"
        action={
          <Button onClick={() => router.push("/dashboard/orders")}>
            Back to Orders
          </Button>
        }
      />
    );
  }

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    processing: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-admin-text">
            Order #{order.id}
          </h1>
          <p className="text-admin-textLight mt-1">
            {order.createdAt
              ? new Date(order.createdAt).toLocaleString()
              : "N/A"}
          </p>
        </div>
        <Button variant="secondary" onClick={() => router.back()}>
          Back
        </Button>
      </div>

      {/* Order Status */}
      <Card>
        <CardHeader>
          <CardTitle>Order Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                statusColors[order.status] || statusColors.pending
              }`}
            >
              {order.status || "pending"}
            </span>
            <select
              value={order.status || "pending"}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight sm:text-sm"
              disabled={updateOrderStatus.isLoading}
            >
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Customer Information */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-admin-textLight">
                Customer ID
              </p>
              <p className="mt-1 text-admin-text">#{order.userId}</p>
            </div>
            {order.user?.email && (
              <div>
                <p className="text-sm font-medium text-admin-textLight">
                  Email
                </p>
                <p className="mt-1 text-admin-text">{order.user.email}</p>
              </div>
            )}
            {order.user?.name && (
              <div>
                <p className="text-sm font-medium text-admin-textLight">Name</p>
                <p className="mt-1 text-admin-text">{order.user.name}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Order Items */}
      <Card>
        <CardHeader>
          <CardTitle>Order Items</CardTitle>
        </CardHeader>
        <CardContent>
          {order.items && order.items.length > 0 ? (
            <div className="space-y-4">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-admin-text">
                      {item.product?.name || `Product #${item.productId}`}
                    </p>
                    <p className="text-sm text-admin-textLight">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-admin-text">
                      ${(item.price || 0).toFixed(2)}
                    </p>
                    <p className="text-sm text-admin-textLight">
                      Subtotal: $
                      {((item.price || 0) * (item.quantity || 0)).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-admin-textLight">No items in this order</p>
          )}
        </CardContent>
      </Card>

      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-admin-textLight">Subtotal</span>
              <span className="font-medium text-admin-text">
                ${(order.subtotal || order.total || 0).toFixed(2)}
              </span>
            </div>
            {order.tax && (
              <div className="flex justify-between">
                <span className="text-admin-textLight">Tax</span>
                <span className="font-medium text-admin-text">
                  ${order.tax.toFixed(2)}
                </span>
              </div>
            )}
            {order.shipping && (
              <div className="flex justify-between">
                <span className="text-admin-textLight">Shipping</span>
                <span className="font-medium text-admin-text">
                  ${order.shipping.toFixed(2)}
                </span>
              </div>
            )}
            <div className="pt-3 border-t border-gray-200">
              <div className="flex justify-between">
                <span className="text-lg font-semibold text-admin-text">
                  Total
                </span>
                <span className="text-lg font-bold text-admin-highlight">
                  ${(order.total || 0).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
