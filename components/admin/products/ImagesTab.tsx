"use client";

import { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/FormInput";
import { ProductImage } from "@/lib/types";
import { generateId } from "@/lib/generateId";
import { XMarkIcon, PlusIcon, PhotoIcon } from "@heroicons/react/24/outline";

interface ImagesTabProps {
  form: UseFormReturn<any>;
}

export function ImagesTab({ form }: ImagesTabProps) {
  const { watch, setValue } = form;
  const images: ProductImage[] = watch("images") || [];

  const addImage = () => {
    const newImage: ProductImage = {
      id: generateId(),
      productId: watch("id") || "",
      url: "",
      altText: watch("name") || "",
      name: watch("name") || "",
      externalId: null,
      sortOrder: images.length,
      createdAt: new Date().toISOString(),
    };
    setValue("images", [...images, newImage]);
  };

  const removeImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setValue("images", updated);
  };

  const updateImage = (
    index: number,
    field: keyof ProductImage,
    value: any
  ) => {
    const updated = [...images];
    updated[index] = { ...updated[index], [field]: value };
    setValue("images", updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Product Images
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Add product images with S3-compatible URLs
          </p>
        </div>
        <Button onClick={addImage} size="sm" className="gap-2">
          <PlusIcon className="h-4 w-4" />
          Add Image
        </Button>
      </div>

      {images.length === 0 ? (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-12 text-center">
          <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
            No images
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Add your first product image
          </p>
          <Button onClick={addImage} className="mt-4" size="sm">
            <PlusIcon className="h-4 w-4 mr-2" />
            Add Image
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {images.map((image, index) => (
            <div
              key={image.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
            >
              <div className="flex items-start gap-4">
                {/* Image Preview */}
                <div className="flex-shrink-0">
                  {image.url ? (
                    <img
                      src={image.url}
                      alt={image.altText || "Product image"}
                      className="w-24 h-24 rounded object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect width='100' height='100' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='14' font-family='Arial'%3ENo Image%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  ) : (
                    <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                      <PhotoIcon className="h-8 w-8 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Fields */}
                <div className="flex-1 space-y-3">
                  <Input
                    label="Image URL"
                    placeholder="https://mycdn.myrocky.ca/..."
                    value={image.url}
                    onChange={(e) => updateImage(index, "url", e.target.value)}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      label="Alt Text"
                      placeholder="Image description"
                      value={image.altText || ""}
                      onChange={(e) =>
                        updateImage(index, "altText", e.target.value)
                      }
                    />
                    <Input
                      label="Name"
                      placeholder="Image name"
                      value={image.name}
                      onChange={(e) =>
                        updateImage(index, "name", e.target.value)
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      label="External ID"
                      placeholder="Optional - for S3 reference"
                      value={image.externalId || ""}
                      onChange={(e) =>
                        updateImage(index, "externalId", e.target.value)
                      }
                    />
                    <Input
                      label="Sort Order"
                      type="number"
                      value={image.sortOrder}
                      onChange={(e) =>
                        updateImage(
                          index,
                          "sortOrder",
                          parseInt(e.target.value)
                        )
                      }
                    />
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-sm text-gray-500 dark:text-gray-400">
        <p>
          💡 Tip: Images will be displayed in sort order. First image is the
          main product image.
        </p>
      </div>
    </div>
  );
}
