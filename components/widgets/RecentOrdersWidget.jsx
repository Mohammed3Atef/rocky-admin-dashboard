"use client";

import { useRouter } from "next/navigation";
import { useOrders } from "@/hooks/api";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  LoadingState,
  EmptyState,
  Button,
} from "@/components/ui";

/**
 * Recent Orders Widget
 * Displays the latest orders with status
 */
export function RecentOrdersWidget() {
  const router = useRouter();
  const { data: orders, isLoading } = useOrders({ limit: 5 });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <LoadingState message="Loading orders..." />
        </CardContent>
      </Card>
    );
  }

  if (!orders?.data || orders.data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="No orders yet"
            description="Orders will appear here"
          />
        </CardContent>
      </Card>
    );
  }

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    processing: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };

  return (
    <Card>
      <CardHeader
        actions={
          <Button
            size="sm"
            variant="ghost"
            onClick={() => router.push("/dashboard/orders")}
          >
            View All
          </Button>
        }
      >
        <CardTitle>Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {orders.data.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
              onClick={() => router.push(`/dashboard/orders/${order.id}`)}
            >
              <div className="flex-1">
                <p className="font-medium text-admin-text">Order #{order.id}</p>
                <p className="text-sm text-admin-textLight">
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-medium text-admin-text">
                  ${(order.total || 0).toFixed(2)}
                </span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    statusColors[order.status] || statusColors.pending
                  }`}
                >
                  {order.status || "pending"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default RecentOrdersWidget;
