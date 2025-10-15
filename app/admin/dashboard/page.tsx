"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { getProducts } from "@/lib/storage";
import { Product } from "@/lib/types";
import {
  ShoppingBagIcon,
  CurrencyDollarIcon,
  UsersIcon,
  ChartBarIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    publishedProducts: 0,
    totalSales: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    const loadedProducts = getProducts();
    setProducts(loadedProducts);

    // Calculate stats
    const published = loadedProducts.filter(
      (p) => p.status === "PUBLISHED"
    ).length;
    const totalSales = loadedProducts.reduce((sum, p) => sum + p.totalSales, 0);
    console.log(loadedProducts);
    console.log(loadedProducts);
    console.log(loadedProducts);
    const totalRevenue = loadedProducts.reduce(
      (sum, p) => sum + parseFloat(p.basePrice) * p.totalSales,
      0
    );

    setStats({
      totalProducts: loadedProducts.length,
      publishedProducts: published,
      totalSales,
      totalRevenue,
    });
  }, []);

  const recentProducts = products.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Welcome to Rocky Admin Dashboard
          </p>
        </div>
        <Link href="/admin/products/add">
          <Button className="gap-2">
            <PlusIcon className="h-5 w-5" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <ShoppingBagIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Products
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalProducts}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Published
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.publishedProducts}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <UsersIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Sales
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalSales.toLocaleString()}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <CurrencyDollarIcon className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Revenue
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(stats.totalRevenue, "CAD")}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/products/add">
            <Button>Add New Product</Button>
          </Link>
          <Link href="/admin/categories">
            <Button variant="secondary">Manage Categories</Button>
          </Link>
          <Link href="/admin/media">
            <Button variant="secondary">Upload Media</Button>
          </Link>
          <Link href="/admin/settings">
            <Button variant="secondary">Settings</Button>
          </Link>
        </div>
      </Card>

      {/* Recent Products */}
      <Card
        title="Recent Products"
        actions={
          <Link href="/admin/products">
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </Link>
        }
      >
        {recentProducts.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingBagIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              No products yet
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Get started by creating a new product.
            </p>
            <div className="mt-6">
              <Link href="/admin/products/add">
                <Button>
                  <PlusIcon className="h-5 w-5 mr-2" />
                  Add Product
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {recentProducts.map((product) => (
              <Link
                key={product.id}
                href={`/admin/products/${product.id}/edit`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {product.images[0] ? (
                    <img
                      src={product.images[0].url}
                      alt={product.name}
                      className="w-12 h-12 rounded object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                      <ShoppingBagIcon className="h-6 w-6 text-gray-400" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {product.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {product.type} • {product.sku}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(product.basePrice, "CAD")}
                  </p>
                  <span
                    className={`inline-block px-2 py-1 text-xs rounded-full ${
                      product.status === "PUBLISHED"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                    }`}
                  >
                    {product.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
