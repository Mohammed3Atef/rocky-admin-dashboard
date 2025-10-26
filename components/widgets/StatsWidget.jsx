"use client";

import { useProducts, useOrders } from "@/hooks/api";
import { Card, LoadingState } from "@/components/ui";

/**
 * Stats Widget
 * Displays key metrics in stat cards
 */
export function StatsWidget() {
  const { data: products, isLoading: loadingProducts } = useProducts({
    limit: 1,
  });
  const { data: orders, isLoading: loadingOrders } = useOrders({ limit: 1 });

  if (loadingProducts || loadingOrders) {
    return (
      <Card>
        <LoadingState message="Loading stats..." />
      </Card>
    );
  }

  const stats = [
    {
      label: "Total Products",
      value: products?.total || 0,
      color: "bg-blue-500",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
        </svg>
      ),
    },
    {
      label: "Total Orders",
      value: orders?.total || 0,
      color: "bg-green-500",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
          <path
            fillRule="evenodd"
            d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      label: "Pending Orders",
      value: orders?.data?.filter((o) => o.status === "pending").length || 0,
      color: "bg-yellow-500",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      label: "Low Stock Items",
      value: products?.data?.filter((p) => p.stock < 10).length || 0,
      color: "bg-red-500",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-admin-textLight mb-1">
                {stat.label}
              </p>
              <p className="text-3xl font-bold text-admin-text">{stat.value}</p>
            </div>
            <div
              className={`flex-shrink-0 p-3 ${
                stat.color
              } bg-opacity-10 rounded-lg ${stat.color.replace("bg-", "text-")}`}
            >
              {stat.icon}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default StatsWidget;
