"use client";

/**
 * MainWrapper Component
 * Wraps main content with consistent padding and layout
 */

export function MainWrapper({ children, title, actions }) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-admin-bg">
      {/* Page Header (optional) */}
      {(title || actions) && (
        <div className="bg-white border-b border-admin-border px-6 py-4">
          <div className="flex items-center justify-between">
            {title && (
              <h1 className="text-2xl font-bold text-admin-text">{title}</h1>
            )}
            {actions && (
              <div className="flex items-center gap-2">{actions}</div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="p-6">{children}</div>
    </div>
  );
}

export default MainWrapper;
