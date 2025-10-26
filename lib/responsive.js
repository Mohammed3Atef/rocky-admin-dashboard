/**
 * Responsive Utilities
 * Helper functions for responsive design
 */

/**
 * Tailwind breakpoints (matches tailwind.config.js)
 */
export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

/**
 * Check if current viewport matches a breakpoint
 */
export function useMediaQuery(query) {
  if (typeof window === "undefined") return false;

  return window.matchMedia(query).matches;
}

/**
 * Check if viewport is mobile (< md)
 */
export function isMobile() {
  if (typeof window === "undefined") return false;
  return window.innerWidth < breakpoints.md;
}

/**
 * Check if viewport is tablet (md to lg)
 */
export function isTablet() {
  if (typeof window === "undefined") return false;
  return (
    window.innerWidth >= breakpoints.md && window.innerWidth < breakpoints.lg
  );
}

/**
 * Check if viewport is desktop (>= lg)
 */
export function isDesktop() {
  if (typeof window === "undefined") return false;
  return window.innerWidth >= breakpoints.lg;
}

/**
 * Get current breakpoint
 */
export function getCurrentBreakpoint() {
  if (typeof window === "undefined") return null;

  const width = window.innerWidth;

  if (width >= breakpoints["2xl"]) return "2xl";
  if (width >= breakpoints.xl) return "xl";
  if (width >= breakpoints.lg) return "lg";
  if (width >= breakpoints.md) return "md";
  if (width >= breakpoints.sm) return "sm";
  return "xs";
}

/**
 * Responsive class helper
 * Returns different classes based on breakpoint
 */
export function responsiveClass(base, responsive = {}) {
  return `${base} ${Object.entries(responsive)
    .map(([breakpoint, className]) => `${breakpoint}:${className}`)
    .join(" ")}`;
}
