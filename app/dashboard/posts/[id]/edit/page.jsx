"use client";

// Force dynamic rendering
export const dynamic = "force-dynamic";

import { useRouter } from "next/navigation";
import { Button, Card } from "@/components/ui";

/**
 * Edit Post Page
 * Blog/Posts functionality is not available in the backend API yet
 */
export default function EditPostPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-admin-text">Edit Post</h1>
          <p className="text-admin-textLight mt-1">
            Update an existing blog post
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => router.push("/dashboard/posts")}
        >
          Back to Posts
        </Button>
      </div>

      {/* Coming Soon Message */}
      <Card>
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
            <svg
              className="w-8 h-8 text-admin-highlight"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-admin-text mb-2">
            Blog Posts Feature Coming Soon
          </h2>
          <p className="text-admin-textLight mb-6 max-w-md mx-auto">
            The blog posts API is not yet available. This form will be enabled
            once the backend implements the posts endpoints.
          </p>
          <Button onClick={() => router.push("/dashboard/posts")}>
            Back to Posts
          </Button>
        </div>
      </Card>
    </div>
  );
}
