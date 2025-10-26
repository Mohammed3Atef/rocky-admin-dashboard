"use client";

// Force dynamic rendering
export const dynamic = "force-dynamic";

import { useRouter } from "next/navigation";
import { Button, Card, EmptyState } from "@/components/ui";

/**
 * Posts List Page
 * Blog/Posts functionality is not available in the backend API yet
 */
export default function PostsPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-admin-text">Posts</h1>
          <p className="text-admin-textLight mt-1">
            Manage your blog posts and content
          </p>
        </div>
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
            The blog posts API is not yet available in the backend. This feature
            will be enabled once the posts endpoints are implemented.
          </p>
          <div className="space-y-3">
            <p className="text-sm text-admin-textLight">
              <strong>Missing API Endpoints:</strong>
            </p>
            <ul className="text-sm text-admin-textLight space-y-1 max-w-sm mx-auto">
              <li>• GET /api/v1/posts - List all posts</li>
              <li>• POST /api/v1/posts - Create new post</li>
              <li>• GET /api/v1/posts/:id - Get single post</li>
              <li>• PATCH /api/v1/posts/:id - Update post</li>
              <li>• DELETE /api/v1/posts/:id - Delete post</li>
            </ul>
          </div>
          <div className="mt-8">
            <Button
              variant="secondary"
              onClick={() => router.push("/dashboard")}
            >
              Go to Dashboard
            </Button>
          </div>
        </div>
      </Card>

      {/* Feature Preview */}
      <Card>
        <h3 className="text-lg font-semibold text-admin-text mb-4">
          Planned Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <svg
                className="w-5 h-5 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-admin-text">
                Create & Edit Posts
              </h4>
              <p className="text-sm text-admin-textLight">
                Rich text editor for creating blog content
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <svg
                className="w-5 h-5 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-admin-text">
                Publish/Draft Status
              </h4>
              <p className="text-sm text-admin-textLight">
                Control post visibility and scheduling
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <svg
                className="w-5 h-5 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-admin-text">Categories & Tags</h4>
              <p className="text-sm text-admin-textLight">
                Organize posts with categories and tags
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <svg
                className="w-5 h-5 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-admin-text">SEO Optimization</h4>
              <p className="text-sm text-admin-textLight">
                Meta titles, descriptions, and keywords
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
