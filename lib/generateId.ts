import { v4 as uuidv4 } from "uuid";

// Generate unique ID (similar to Prisma's cuid)
export function generateId(): string {
  return uuidv4().replace(/-/g, "").substring(0, 25);
}

// Generate slug from text
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Generate SKU
export function generateSKU(productName: string, variant?: string): string {
  const prefix = productName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .substring(0, 3);

  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  const variantSuffix = variant ? `-${variant}` : "";

  return `${prefix}-${random}${variantSuffix}`;
}
