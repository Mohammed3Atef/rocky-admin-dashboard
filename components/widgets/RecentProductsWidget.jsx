"use client";

import { useRouter } from "next/navigation";
import { useProducts } from "@/hooks/api";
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
 * Recent Products Widget
 * Displays recently added products
 */
export function RecentProductsWidget() {
  const router = useRouter();
  const { data: products, isLoading } = useProducts({ limit: 5 });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Products</CardTitle>
        </CardHeader>
        <CardContent>
          <LoadingState message="Loading products..." />
        </CardContent>
      </Card>
    );
  }

  if (!products?.data || products.data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Products</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="No products yet"
            description="Products will appear here"
            action={
              <Button
                size="sm"
                onClick={() => router.push("/dashboard/products/add")}
              >
                Add Product
              </Button>
            }
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader
        actions={
          <Button
            size="sm"
            variant="ghost"
            onClick={() => router.push("/dashboard/products")}
          >
            View All
          </Button>
        }
      >
        <CardTitle>Recent Products</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {products.data.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
              onClick={() =>
                router.push(`/dashboard/products/${product.id}/edit`)
              }
            >
              <div className="flex-1">
                <p className="font-medium text-admin-text">{product.name}</p>
                <p className="text-sm text-admin-textLight">
                  Stock: {product.stock || 0} • SKU: {product.sku || "N/A"}
                </p>
              </div>
              <div className="text-right">
                <p className="font-medium text-admin-text">
                  ${(product.price || 0).toFixed(2)}
                </p>
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    product.status === "active"
                      ? "bg-green-100 text-green-800"
                      : product.status === "draft"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {product.status || "inactive"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default RecentProductsWidget;
