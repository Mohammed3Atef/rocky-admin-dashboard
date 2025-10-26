"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { FormSection, FormField } from "../ProductFormTabs";

/**
 * Images Tab - Product Images Management
 */
export function ImagesTab({ formData, onChange, errors }) {
  const [imageUrl, setImageUrl] = useState("");

  const images = formData.images || [];

  const handleAddImage = () => {
    if (!imageUrl.trim()) return;

    const newImage = {
      id: `temp_${Date.now()}`,
      url: imageUrl,
      altText: formData.name || "",
      name: formData.name || "Product Image",
      sortOrder: images.length,
    };

    onChange("images", [...images, newImage]);
    setImageUrl("");
  };

  const handleRemoveImage = (imageId) => {
    onChange(
      "images",
      images.filter((img) => img.id !== imageId)
    );
  };

  const handleUpdateImageAlt = (imageId, altText) => {
    onChange(
      "images",
      images.map((img) => (img.id === imageId ? { ...img, altText } : img))
    );
  };

  const handleMoveImage = (index, direction) => {
    const newImages = [...images];
    const targetIndex = direction === "up" ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= newImages.length) return;

    [newImages[index], newImages[targetIndex]] = [
      newImages[targetIndex],
      newImages[index],
    ];

    // Update sort order
    newImages.forEach((img, idx) => {
      img.sortOrder = idx;
    });

    onChange("images", newImages);
  };

  return (
    <div className="space-y-6">
      <FormSection
        title="Product Images"
        description="Add and manage product images. First image will be the featured image."
      >
        {/* Add New Image */}
        <FormField
          label="Add Image URL"
          error={errors?.images}
          helpText="Enter a direct URL to an image (https://...)"
        >
          <div className="flex gap-2">
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight"
            />
            <Button onClick={handleAddImage} disabled={!imageUrl.trim()}>
              Add Image
            </Button>
          </div>
        </FormField>

        {/* Image Gallery */}
        {images.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {images.map((image, index) => (
              <div
                key={image.id}
                className="border border-gray-200 rounded-lg p-4 space-y-3"
              >
                {/* Image Preview */}
                <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.altText || "Product"}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/400?text=Image+Not+Found";
                    }}
                  />
                  {index === 0 && (
                    <div className="absolute top-2 left-2 bg-admin-highlight text-white text-xs px-2 py-1 rounded">
                      Featured
                    </div>
                  )}
                </div>

                {/* Alt Text */}
                <input
                  type="text"
                  value={image.altText || ""}
                  onChange={(e) =>
                    handleUpdateImageAlt(image.id, e.target.value)
                  }
                  placeholder="Alt text for SEO"
                  className="w-full text-sm px-2 py-1 border border-gray-300 rounded"
                />

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleMoveImage(index, "up")}
                    disabled={index === 0}
                    className="flex-1 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ↑ Up
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveImage(index, "down")}
                    disabled={index === images.length - 1}
                    className="flex-1 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ↓ Down
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(image.id)}
                    className="flex-1 px-2 py-1 text-xs bg-red-100 hover:bg-red-200 text-red-700 rounded"
                  >
                    Remove
                  </button>
                </div>

                {/* URL Display */}
                <p
                  className="text-xs text-admin-textLight truncate"
                  title={image.url}
                >
                  {image.url}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="mt-2 text-sm text-admin-textLight">
              No images added yet. Add an image URL above to get started.
            </p>
          </div>
        )}
      </FormSection>
    </div>
  );
}
