import { Product, Category } from "./types";

const STORAGE_KEYS = {
  PRODUCTS: "rocky_products",
  CATEGORIES: "rocky_categories",
  SETTINGS: "rocky_settings",
} as const;

// Products
export function getProducts(): Product[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  return data ? JSON.parse(data) : [];
}

export function saveProducts(products: Product[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

export function getProductById(id: string): Product | null {
  const products = getProducts();
  return products.find((p) => p.id === id) || null;
}

export function addProduct(product: Product): void {
  const products = getProducts();
  products.push(product);
  saveProducts(products);
}

export function updateProduct(id: string, updatedProduct: Product): void {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    products[index] = updatedProduct;
    saveProducts(products);
  }
}

export function deleteProduct(id: string): void {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  saveProducts(filtered);
}

// Categories
export function getCategories(): Category[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
  if (!data) {
    // Initialize with default categories
    const defaultCategories: Category[] = [
      { id: "cat1", name: "Men's Health", slug: "mens-health" },
      { id: "cat2", name: "Women's Health", slug: "womens-health" },
      { id: "cat3", name: "Weight Loss", slug: "weight-loss" },
      { id: "cat4", name: "Hair Loss", slug: "hair-loss" },
      { id: "cat5", name: "Skin Care", slug: "skin-care" },
    ];
    saveCategories(defaultCategories);
    return defaultCategories;
  }
  return JSON.parse(data);
}

export function saveCategories(categories: Category[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
}

export function addCategory(category: Category): void {
  const categories = getCategories();
  categories.push(category);
  saveCategories(categories);
}

// Settings
export interface AppSettings {
  currency: "CAD" | "USD";
  theme: "light" | "dark" | "system";
}

export function getSettings(): AppSettings {
  if (typeof window === "undefined") {
    return { currency: "CAD", theme: "system" };
  }
  const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return data ? JSON.parse(data) : { currency: "CAD", theme: "system" };
}

export function saveSettings(settings: AppSettings): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}
