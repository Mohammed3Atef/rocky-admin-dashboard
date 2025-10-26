/**
 * Configuration Constants
 * Central place for app-wide configuration
 */

export const API_CONFIG = {
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE ||
    "https://rocky-be-production.up.railway.app",
  docsURL:
    process.env.NEXT_PUBLIC_API_DOCS_URL ||
    "https://rocky-be-production.up.railway.app/api/docs",
  timeout: 30000,
};

export const THEME = {
  colors: {
    bg: "#F5F6F8",
    sidebar: "#23282D",
    sidebarHover: "#1D2327",
    highlight: "#2271B1",
    highlightHover: "#135E96",
    border: "#C3C4C7",
    text: "#1E1E1E",
    textLight: "#50575E",
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
  borderRadius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
  },
};

export const APP_CONFIG = {
  name: "Rocky Admin Dashboard",
  version: "0.1.0",
};
