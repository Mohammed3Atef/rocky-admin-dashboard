"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Select } from "@/components/shared/FormInput";
import {
  getSettings,
  saveSettings,
  getProducts,
  saveProducts,
} from "@/lib/storage";
import { downloadJSON } from "@/lib/utils";
import toast from "react-hot-toast";
import {
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

export default function SettingsPage() {
  const [currency, setCurrency] = useState<"CAD" | "USD">("CAD");

  useEffect(() => {
    const settings = getSettings();
    setCurrency(settings.currency);
  }, []);

  const handleSaveCurrency = () => {
    const settings = getSettings();
    settings.currency = currency;
    saveSettings(settings);
    toast.success("Currency setting saved");
  };

  const handleExportAll = () => {
    const products = getProducts();
    const exportData = {
      products,
      pagination: {
        page: 1,
        limit: products.length,
        total: products.length,
        pages: 1,
      },
      id_mapping: products.map((p, index) => ({
        woo_id: `WOO-${10000 + index}`,
        new_id: p.id,
        type: "product",
      })),
    };
    downloadJSON(exportData, `rocky-products-export-${Date.now()}.json`);
    toast.success(`Exported ${products.length} products`);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (data.products && Array.isArray(data.products)) {
          saveProducts(data.products);
          toast.success(`Imported ${data.products.length} products`);
          window.location.reload();
        } else {
          toast.error("Invalid file format");
        }
      } catch (error) {
        toast.error("Failed to parse JSON file");
      }
    };
    reader.readAsText(file);
  };

  const handleClearAll = () => {
    if (
      confirm(
        "Are you sure you want to clear ALL data? This action cannot be undone!"
      )
    ) {
      localStorage.clear();
      toast.success("All data cleared");
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Configure your admin dashboard
        </p>
      </div>

      {/* General Settings */}
      <Card title="General Settings">
        <div className="space-y-4">
          <div className="max-w-xs">
            <Select
              label="Default Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as "CAD" | "USD")}
              options={[
                { value: "CAD", label: "CAD - Canadian Dollar" },
                { value: "USD", label: "USD - US Dollar" },
              ]}
              helperText="Used for displaying prices throughout the dashboard"
            />
          </div>
          <Button onClick={handleSaveCurrency}>Save Currency</Button>
        </div>
      </Card>

      {/* Data Management */}
      <Card title="Data Management">
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
              Export Data
            </h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Download all products as JSON for backup or migration
            </p>
            <Button
              onClick={handleExportAll}
              variant="secondary"
              className="gap-2"
            >
              <ArrowDownTrayIcon className="h-5 w-5" />
              Export All Products
            </Button>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
              Import Data
            </h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Upload a JSON file to import products (will replace existing data)
            </p>
            <label className="cursor-pointer">
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
              <span className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none bg-gray-200 hover:bg-gray-300 text-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white h-10 px-4 text-base gap-2 cursor-pointer">
                <ArrowUpTrayIcon className="h-5 w-5" />
                Import Products
              </span>
            </label>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
              Clear All Data
            </h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Remove all products and categories from localStorage
            </p>
            <Button onClick={handleClearAll} variant="danger" className="gap-2">
              <TrashIcon className="h-5 w-5" />
              Clear All Data
            </Button>
          </div>
        </div>
      </Card>

      {/* WooCommerce Migration */}
      <Card title="WooCommerce Migration">
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            This dashboard supports zero-downtime migration from WooCommerce:
          </p>
          <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1 pl-4">
            <li>Export includes id_mapping table for data synchronization</li>
            <li>Attribute normalization maintains WooCommerce structure</li>
            <li>
              Subscription fields compatible with WooCommerce Subscriptions
            </li>
            <li>Product types map directly (Simple, Variable, Subscription)</li>
          </ul>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h5 className="text-sm font-medium text-blue-900 dark:text-blue-200 mb-2">
              Migration Steps:
            </h5>
            <ol className="list-decimal list-inside text-sm text-blue-800 dark:text-blue-300 space-y-1 pl-4">
              <li>Export products from WooCommerce as JSON</li>
              <li>Transform data to match this schema</li>
              <li>Import using the "Import Products" button above</li>
              <li>Verify all products, variants, and subscriptions</li>
              <li>Update frontend to use new API endpoints</li>
            </ol>
          </div>
        </div>
      </Card>

      {/* RBAC Placeholder */}
      <Card title="Role-Based Access Control (Placeholder)">
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            In production, configure user roles and permissions:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                Admin
              </h5>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Full access to all features
              </p>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                Editor
              </h5>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Can create and edit products
              </p>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                Viewer
              </h5>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Read-only access
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* System Info */}
      <Card title="System Information">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500 dark:text-gray-400">Version</p>
            <p className="font-medium text-gray-900 dark:text-white">1.0.0</p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">Framework</p>
            <p className="font-medium text-gray-900 dark:text-white">
              Next.js 14
            </p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">Storage</p>
            <p className="font-medium text-gray-900 dark:text-white">
              localStorage (Client-side)
            </p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">Products Count</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {getProducts().length}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
