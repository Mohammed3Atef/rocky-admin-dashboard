// Core TypeScript types matching the JSON structure

export type ProductType =
  | "SIMPLE"
  | "VARIABLE"
  | "SUBSCRIPTION"
  | "VARIABLE_SUBSCRIPTION";
export type ProductStatus = "PUBLISHED" | "DRAFT" | "ARCHIVED";
export type TaxStatus = "TAXABLE" | "SHIPPING" | "NONE";
export type Backorders = "NO" | "NOTIFY" | "YES";
export type SubscriptionPeriod = "DAY" | "WEEK" | "MONTH" | "YEAR";
export type Currency = "CAD" | "USD";

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  altText: string | null;
  name: string;
  externalId: string | null;
  sortOrder: number;
  createdAt: string;
}

export interface VariantAttribute {
  id: string;
  variantId: string;
  name: string;
  value: string;
}

export interface Variant {
  id: string;
  productId: string;
  name: string;
  sku: string;
  description: string | null;
  imageUrl: string | null;
  price: string;
  salePrice: string | null;
  virtual: boolean;
  downloadable: boolean;
  soldIndividually: boolean;
  taxStatus: TaxStatus;
  taxClass: string | null;
  shippingClass: string | null;
  stockQuantity: number;
  manageStock: boolean;
  backorders: Backorders;
  minQty: number | null;
  maxQty: number | null;
  weight: string | null;
  length: string | null;
  width: string | null;
  height: string | null;
  subscriptionPeriod: SubscriptionPeriod | null;
  subscriptionInterval: number | null;
  subscriptionLength: number;
  subscriptionSignUpFee: string | null;
  subscriptionTrialLength: number | null;
  subscriptionTrialPeriod: SubscriptionPeriod | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  attributes: VariantAttribute[];
}

export interface AttributeOptionVariant {
  id: string;
  name: string;
  sku: string;
  price: string;
  salePrice: string | null;
  stockQuantity: number;
  subscriptionPeriod: SubscriptionPeriod | null;
  subscriptionInterval: number | null;
  subscriptionSignUpFee: string;
  subscriptionTrialLength: number | null;
  subscriptionTrialPeriod: SubscriptionPeriod | null;
}

export interface AttributeOption {
  value: string;
  variants: AttributeOptionVariant[];
}

export interface ProductAttribute {
  id: string;
  productId: string;
  name: string;
  value: string;
  slug: string;
  position: number;
  visible: boolean;
  variation: boolean;
  options: AttributeOption[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ProductCategory {
  productId: string;
  categoryId: string;
  category: Category;
}

export interface Metadata {
  id?: string;
  key: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  type: ProductType;
  status: ProductStatus;
  basePrice: string;
  salePrice: string | null;
  featured: boolean;
  virtual: boolean;
  downloadable: boolean;
  reviewsAllowed: boolean;
  taxStatus: TaxStatus;
  taxClass: string | null;
  shippingRequired: boolean;
  shippingClass: string | null;
  sku: string;
  trackInventory: boolean;
  stockQuantity: number;
  lowStockThreshold: number | null;
  backorders: Backorders;
  weight: string | null;
  length: string | null;
  width: string | null;
  height: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  totalSales: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  images: ProductImage[];
  attributes: ProductAttribute[];
  categories: ProductCategory[];
  variants: Variant[];
  metadata: Metadata[];
}

export interface ProductListResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface IdMapping {
  woo_id: string;
  new_id: string;
  type: string;
}

export interface ExportData extends ProductListResponse {
  id_mapping: IdMapping[];
}
