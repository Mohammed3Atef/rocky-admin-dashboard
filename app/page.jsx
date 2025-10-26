import Link from "next/link";

/**
 * Home Page
 * Landing page that redirects to dashboard
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-admin-bg">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-admin-text">
          Rocky Admin Dashboard
        </h1>
        <p className="text-lg text-admin-textLight mb-8">
          Production-ready admin panel powered by Next.js
        </p>
        <Link
          href="/dashboard"
          className="inline-block px-6 py-3 bg-admin-highlight text-white rounded-lg hover:bg-admin-highlightHover transition-colors"
        >
          Go to Dashboard →
        </Link>
      </div>
    </main>
  );
}
