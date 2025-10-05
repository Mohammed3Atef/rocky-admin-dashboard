import { z } from "zod";

// Enums
export const ProductTypeEnum = z.enum([
  "SIMPLE",
  "VARIABLE",
  "SUBSCRIPTION",
  "VARIABLE_SUBSCRIPTION",
]);
export const ProductStatusEnum = z.enum(["PUBLISHED", "DRAFT", "ARCHIVED"]);
export const TaxStatusEnum = z.enum(["TAXABLE", "SHIPPING", "NONE"]);
export const BackordersEnum = z.enum(["NO", "NOTIFY", "YES"]);
export const SubscriptionPeriodEnum = z.enum(["DAY", "WEEK", "MONTH", "YEAR"]);
export const ShippingClassEnum = z.enum(["prescriptions", "standard"]);

// Image schema
export const ProductImageSchema = z.object({
  id: z.string(),
  productId: z.string(),
  url: z.string().url(),
  altText: z.string().nullable(),
  name: z.string(),
  externalId: z.string().nullable(),
  sortOrder: z.number(),
  createdAt: z.string(),
});

// Variant Attribute schema
export const VariantAttributeSchema = z.object({
  id: z.string(),
  variantId: z.string(),
  name: z.string(),
  value: z.string(),
});

// Variant schema
export const VariantSchema = z.object({
  id: z.string(),
  productId: z.string(),
  name: z.string().min(1, "Variant name is required"),
  sku: z.string().min(1, "SKU is required"),
  description: z.string().nullable(),
  imageUrl: z.string().nullable(),
  price: z.string().min(1, "Price is required"),
  salePrice: z.string().nullable(),
  virtual: z.boolean(),
  downloadable: z.boolean(),
  soldIndividually: z.boolean(),
  taxStatus: TaxStatusEnum,
  taxClass: z.string().nullable(),
  shippingClass: z.string().nullable(),
  stockQuantity: z.number().min(0),
  manageStock: z.boolean(),
  backorders: BackordersEnum,
  minQty: z.number().nullable(),
  maxQty: z.number().nullable(),
  weight: z.string().nullable(),
  length: z.string().nullable(),
  width: z.string().nullable(),
  height: z.string().nullable(),
  subscriptionPeriod: SubscriptionPeriodEnum.nullable(),
  subscriptionInterval: z.number().nullable(),
  subscriptionLength: z.number(),
  subscriptionSignUpFee: z.string().nullable(),
  subscriptionTrialLength: z.number().nullable(),
  subscriptionTrialPeriod: SubscriptionPeriodEnum.nullable(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  attributes: z.array(VariantAttributeSchema),
});

// Attribute Option Variant schema (nested in attributes)
export const AttributeOptionVariantSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  sku: z.string().min(1, "SKU is required"),
  price: z.string().min(1, "Price is required"),
  salePrice: z.string().nullable(),
  stockQuantity: z.number().min(0),
  subscriptionPeriod: SubscriptionPeriodEnum.nullable(),
  subscriptionInterval: z.number().nullable(),
  subscriptionSignUpFee: z.string(),
  subscriptionTrialLength: z.number().nullable(),
  subscriptionTrialPeriod: SubscriptionPeriodEnum.nullable(),
});

export const AttributeOptionSchema = z.object({
  value: z.string(),
  variants: z.array(AttributeOptionVariantSchema),
});

export const ProductAttributeSchema = z.object({
  id: z.string(),
  productId: z.string(),
  name: z.string().min(1, "Attribute name is required"),
  value: z.string(),
  slug: z.string(),
  position: z.number(),
  visible: z.boolean(),
  variation: z.boolean(),
  options: z.array(AttributeOptionSchema),
});

// Category schema
export const CategorySchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Category name is required"),
  slug: z.string(),
});

export const ProductCategorySchema = z.object({
  productId: z.string(),
  categoryId: z.string(),
  category: CategorySchema,
});

// Metadata schema
export const MetadataSchema = z.object({
  id: z.string().optional(),
  key: z.string().min(1, "Key is required"),
  value: z.string(),
});

// Main Product schema
export const ProductSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Product name is required"),
  slug: z.string(),
  description: z.string().nullable(),
  shortDescription: z.string().nullable(),
  type: ProductTypeEnum,
  status: ProductStatusEnum,
  basePrice: z.string().min(1, "Base price is required"),
  salePrice: z.string().nullable(),
  featured: z.boolean(),
  virtual: z.boolean(),
  downloadable: z.boolean(),
  reviewsAllowed: z.boolean(),
  taxStatus: TaxStatusEnum,
  taxClass: z.string().nullable(),
  shippingRequired: z.boolean(),
  shippingClass: z.string().nullable(),
  sku: z.string().min(1, "SKU is required"),
  trackInventory: z.boolean(),
  stockQuantity: z.number().min(0),
  lowStockThreshold: z.number().nullable(),
  backorders: BackordersEnum,
  weight: z.string().nullable(),
  length: z.string().nullable(),
  width: z.string().nullable(),
  height: z.string().nullable(),
  metaTitle: z.string().nullable(),
  metaDescription: z.string().nullable(),
  totalSales: z.number().min(0),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  images: z.array(ProductImageSchema),
  attributes: z.array(ProductAttributeSchema),
  categories: z.array(ProductCategorySchema),
  variants: z.array(VariantSchema),
  metadata: z.array(MetadataSchema),
});

// Form schemas (for React Hook Form)
export const ProductFormSchema = ProductSchema.partial({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
});
