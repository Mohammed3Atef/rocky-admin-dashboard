"use client";

import { useState } from "react";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/FormInput";
import { PhotoIcon, LinkIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { copyToClipboard } from "@/lib/utils";

export default function MediaPage() {
  const [imageUrl, setImageUrl] = useState("");
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleAddImage = () => {
    if (!imageUrl.trim()) {
      toast.error("Please enter an image URL");
      return;
    }

    try {
      new URL(imageUrl);
      setUploadedImages([...uploadedImages, imageUrl]);
      setImageUrl("");
      toast.success("Image added to library");
    } catch {
      toast.error("Invalid URL");
    }
  };

  const handleCopyUrl = async (url: string) => {
    const success = await copyToClipboard(url);
    if (success) {
      toast.success("URL copied to clipboard");
    } else {
      toast.error("Failed to copy URL");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Media Library
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your product images and media files
        </p>
      </div>

      {/* Upload Section */}
      <Card title="Add Image">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
            <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              S3-Compatible Upload (Simulated)
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              In production, this would upload to your S3-compatible storage
            </p>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Or paste image URL (e.g., https://mycdn.myrocky.ca/...)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddImage();
                }
              }}
            />
            <Button onClick={handleAddImage} className="whitespace-nowrap">
              Add Image
            </Button>
          </div>

          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p>💡 Example URLs:</p>
            <ul className="list-disc list-inside pl-2 mt-1">
              <li>
                https://mycdn.myrocky.ca/wp-content/uploads/20240403134150/sildenafil_online_canada.webp
              </li>
              <li>https://images.unsplash.com/photo-...</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Gallery */}
      <Card title="Image Library">
        {uploadedImages.length === 0 ? (
          <div className="text-center py-12">
            <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              No images yet
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Add your first image to the library
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {uploadedImages.map((url, index) => (
              <div
                key={index}
                className="group relative aspect-square border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
              >
                <img
                  src={url}
                  alt={`Media ${index + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='14' font-family='Arial'%3EInvalid Image%3C/text%3E%3C/svg%3E";
                  }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                  <Button
                    size="sm"
                    onClick={() => handleCopyUrl(url)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity gap-2"
                  >
                    <LinkIcon className="h-4 w-4" />
                    Copy URL
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Integration Info */}
      <Card title="Integration Notes">
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            This media library simulates S3-compatible storage. In production,
            you would integrate with:
          </p>
          <ul>
            <li>
              <strong>AWS S3</strong> - Industry standard cloud storage
            </li>
            <li>
              <strong>DigitalOcean Spaces</strong> - S3-compatible with CDN
            </li>
            <li>
              <strong>Cloudflare R2</strong> - Zero egress fees
            </li>
            <li>
              <strong>Backblaze B2</strong> - Cost-effective alternative
            </li>
          </ul>
          <p className="mt-4">
            <strong>Implementation Steps:</strong>
          </p>
          <ol>
            <li>Set up S3 bucket with public read access</li>
            <li>Configure CORS for browser uploads</li>
            <li>Generate presigned URLs for secure uploads</li>
            <li>
              Store metadata (file size, dimensions, alt text) in database
            </li>
            <li>Enable CDN for fast global delivery</li>
          </ol>
        </div>
      </Card>
    </div>
  );
}
