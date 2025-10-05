"use client";

import { UseFormReturn } from "react-hook-form";
import {
  Input,
  Textarea,
  Select,
  Checkbox,
} from "@/components/shared/FormInput";
import { Product } from "@/lib/types";

interface GeneralTabProps {
  form: UseFormReturn<any>;
}

export function GeneralTab({ form }: GeneralTabProps) {
  const {
    register,
    formState: { errors },
    watch,
  } = form;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Product Name"
          required
          {...register("name")}
          error={errors.name?.message as string}
          placeholder="e.g., Sildenafil"
        />
        <Input
          label="Slug"
          {...register("slug")}
          error={errors.slug?.message as string}
          helperText="Leave empty to auto-generate from name"
          placeholder="e.g., sildenafil"
        />
      </div>

      <Textarea
        label="Description"
        {...register("description")}
        error={errors.description?.message as string}
        placeholder="Full product description"
        rows={5}
      />

      <Textarea
        label="Short Description"
        {...register("shortDescription")}
        error={errors.shortDescription?.message as string}
        placeholder="Brief product summary"
        rows={2}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Select
          label="Product Type"
          required
          {...register("type")}
          options={[
            { value: "SIMPLE", label: "Simple Product" },
            { value: "VARIABLE", label: "Variable Product" },
            { value: "SUBSCRIPTION", label: "Subscription" },
            { value: "VARIABLE_SUBSCRIPTION", label: "Variable Subscription" },
          ]}
          error={errors.type?.message as string}
        />

        <Select
          label="Status"
          required
          {...register("status")}
          options={[
            { value: "PUBLISHED", label: "Published" },
            { value: "DRAFT", label: "Draft" },
            { value: "ARCHIVED", label: "Archived" },
          ]}
          error={errors.status?.message as string}
        />

        <Input
          label="SKU"
          required
          {...register("sku")}
          error={errors.sku?.message as string}
          placeholder="e.g., ED227G"
        />
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Pricing
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Base Price (CAD)"
            type="number"
            step="0.01"
            required
            {...register("basePrice")}
            error={errors.basePrice?.message as string}
            placeholder="0.00"
          />
          <Input
            label="Sale Price (CAD)"
            type="number"
            step="0.01"
            {...register("salePrice")}
            error={errors.salePrice?.message as string}
            placeholder="Optional"
          />
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Product Flags
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Checkbox label="Featured Product" {...register("featured")} />
          <Checkbox label="Virtual Product" {...register("virtual")} />
          <Checkbox label="Downloadable" {...register("downloadable")} />
          <Checkbox label="Allow Reviews" {...register("reviewsAllowed")} />
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Tax & Shipping
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Tax Status"
            {...register("taxStatus")}
            options={[
              { value: "NONE", label: "None" },
              { value: "TAXABLE", label: "Taxable" },
              { value: "SHIPPING", label: "Shipping Only" },
            ]}
            error={errors.taxStatus?.message as string}
          />
          <Input
            label="Tax Class"
            {...register("taxClass")}
            error={errors.taxClass?.message as string}
            placeholder="Optional"
          />
          <div className="flex items-center gap-2">
            <Checkbox
              label="Shipping Required"
              {...register("shippingRequired")}
            />
          </div>
          <Select
            label="Shipping Class"
            {...register("shippingClass")}
            options={[
              { value: "standard", label: "Standard" },
              { value: "prescriptions", label: "Prescriptions" },
            ]}
            error={errors.shippingClass?.message as string}
          />
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Inventory
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Checkbox label="Track Inventory" {...register("trackInventory")} />
          </div>
          <Input
            label="Stock Quantity"
            type="number"
            {...register("stockQuantity", { valueAsNumber: true })}
            error={errors.stockQuantity?.message as string}
            placeholder="0"
          />
          <Input
            label="Low Stock Threshold"
            type="number"
            {...register("lowStockThreshold", { valueAsNumber: true })}
            error={errors.lowStockThreshold?.message as string}
            placeholder="Optional"
          />
          <Select
            label="Backorders"
            {...register("backorders")}
            options={[
              { value: "NO", label: "Do not allow" },
              { value: "NOTIFY", label: "Allow, but notify customer" },
              { value: "YES", label: "Allow" },
            ]}
            error={errors.backorders?.message as string}
          />
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Dimensions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            label="Weight (kg)"
            type="number"
            step="0.01"
            {...register("weight")}
            error={errors.weight?.message as string}
            placeholder="0.00"
          />
          <Input
            label="Length (cm)"
            type="number"
            step="0.01"
            {...register("length")}
            error={errors.length?.message as string}
            placeholder="0.00"
          />
          <Input
            label="Width (cm)"
            type="number"
            step="0.01"
            {...register("width")}
            error={errors.width?.message as string}
            placeholder="0.00"
          />
          <Input
            label="Height (cm)"
            type="number"
            step="0.01"
            {...register("height")}
            error={errors.height?.message as string}
            placeholder="0.00"
          />
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          SEO
        </h3>
        <div className="space-y-4">
          <Input
            label="Meta Title"
            {...register("metaTitle")}
            error={errors.metaTitle?.message as string}
            placeholder="Optional - defaults to product name"
          />
          <Textarea
            label="Meta Description"
            {...register("metaDescription")}
            error={errors.metaDescription?.message as string}
            placeholder="Optional"
            rows={2}
          />
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Sales Data
        </h3>
        <Input
          label="Total Sales"
          type="number"
          {...register("totalSales", { valueAsNumber: true })}
          error={errors.totalSales?.message as string}
          helperText="Historical sales count (for migration)"
          placeholder="0"
        />
      </div>
    </div>
  );
}
