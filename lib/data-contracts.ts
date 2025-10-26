/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface LoginDto {
  /** @example "user@example.com" */
  email: string;
  /** @example "password123" */
  password: string;
}

export interface RegisterDto {
  /** @example "John" */
  firstName: string;
  /** @example "Doe" */
  lastName: string;
  /** @example "user@example.com" */
  email: string;
  /** @example "password123" */
  password: string;
  /** @example "+1234567890" */
  phone?: string;
}

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface UpdateProfileDto {
  /**
   * User first name
   * @example "John"
   */
  firstName?: string;
  /**
   * User last name
   * @example "Doe"
   */
  lastName?: string;
  /**
   * Phone number
   * @example "+1 416-555-0100"
   */
  phone?: string;
  /**
   * Date of birth
   * @example "1990-01-15"
   */
  dateOfBirth?: string;
  /**
   * Gender
   * @example "MALE"
   */
  gender?: "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";
  /**
   * Avatar URL
   * @example "https://example.com/avatar.jpg"
   */
  avatar?: string;
  /**
   * User locale (language)
   * @example "en"
   */
  locale?: string;
  /**
   * User timezone
   * @example "America/Toronto"
   */
  timezone?: string;
}

export interface UpdatePreferencesDto {
  /**
   * Opt-in for marketing emails
   * @example true
   */
  marketingOptIn?: boolean;
  /**
   * Opt-in for SMS notifications
   * @example false
   */
  smsOptIn?: boolean;
  /**
   * Notification preferences (email, SMS, push)
   * @example {"email":{"orderUpdates":true,"promotions":false,"newsletter":true},"sms":{"orderUpdates":true,"promotions":false},"push":{"orderUpdates":true,"promotions":false}}
   */
  notificationPreferences?: object;
}

export interface ChangePasswordDto {
  /**
   * Current password
   * @example "OldPassword123!"
   */
  currentPassword: string;
  /**
   * New password (minimum 6 characters)
   * @example "NewPassword123!"
   */
  newPassword: string;
}

export interface CreateAddressDto {
  /**
   * Address type
   * @example "SHIPPING"
   */
  type: "SHIPPING" | "BILLING" | "BOTH";
  /**
   * First name
   * @example "John"
   */
  firstName: string;
  /**
   * Last name
   * @example "Doe"
   */
  lastName: string;
  /**
   * Company name
   * @example "Acme Inc."
   */
  company?: string;
  /**
   * Address line 1
   * @example "123 Main Street"
   */
  addressLine1: string;
  /**
   * Address line 2
   * @example "Apt 4B"
   */
  addressLine2?: string;
  /**
   * City
   * @example "Toronto"
   */
  city: string;
  /**
   * State/Province
   * @example "ON"
   */
  state: string;
  /**
   * Postal/ZIP code
   * @example "M5V 3A8"
   */
  postalCode: string;
  /**
   * Country code (ISO 3166-1 alpha-2)
   * @example "CA"
   */
  country: string;
  /**
   * Phone number
   * @example "+1 416-555-0100"
   */
  phone?: string;
  /**
   * Set as default address
   * @example false
   */
  isDefault?: boolean;
}

export interface UpdateAddressDto {
  /**
   * Address type
   * @example "SHIPPING"
   */
  type?: "SHIPPING" | "BILLING" | "BOTH";
  /**
   * First name
   * @example "John"
   */
  firstName?: string;
  /**
   * Last name
   * @example "Doe"
   */
  lastName?: string;
  /**
   * Company name
   * @example "Acme Inc."
   */
  company?: string;
  /**
   * Address line 1
   * @example "123 Main Street"
   */
  addressLine1?: string;
  /**
   * Address line 2
   * @example "Apt 4B"
   */
  addressLine2?: string;
  /**
   * City
   * @example "Toronto"
   */
  city?: string;
  /**
   * State/Province
   * @example "ON"
   */
  state?: string;
  /**
   * Postal/ZIP code
   * @example "M5V 3A8"
   */
  postalCode?: string;
  /**
   * Country code (ISO 3166-1 alpha-2)
   * @example "CA"
   */
  country?: string;
  /**
   * Phone number
   * @example "+1 416-555-0100"
   */
  phone?: string;
  /**
   * Set as default address
   * @example false
   */
  isDefault?: boolean;
}

export interface AdminCreateUserDto {
  /**
   * User email address
   * @example "john.doe@example.com"
   */
  email: string;
  /**
   * First name
   * @example "John"
   */
  firstName: string;
  /**
   * Last name
   * @example "Doe"
   */
  lastName: string;
  /**
   * Password (minimum 6 characters)
   * @example "SecurePassword123!"
   */
  password: string;
  /**
   * Role slugs to assign to the user
   * @example ["customer"]
   */
  roles?: string[];
}

export interface AdminUpdateUserDto {
  /**
   * First name
   * @example "John"
   */
  firstName?: string;
  /**
   * Last name
   * @example "Doe"
   */
  lastName?: string;
  /**
   * User active status
   * @example true
   */
  isActive?: boolean;
  /**
   * Role slugs to assign to the user
   * @example ["customer","admin"]
   */
  roles?: string[];
}

export interface AssignRolesDto {
  /**
   * Role slugs to assign to the user
   * @example ["customer","admin"]
   */
  roles: string[];
}

export interface ProductImageDto {
  /** @example "https://example.com/image.jpg" */
  url: string;
  /** @example "Product image description" */
  altText?: string;
  /** @example 0 */
  sortOrder?: number;
  /** @example "Product Image" */
  name?: string;
  /**
   * External ID (e.g., WordPress media ID)
   * @example "12345"
   */
  externalId?: string;
}

export interface ProductAttributeDto {
  /** @example "Color" */
  name: string;
  /** @example "Blue" */
  value: string;
  /** @example "color" */
  slug?: string;
  /** @example 0 */
  position?: number;
  /** @example true */
  visible?: boolean;
  /**
   * Whether this attribute is used for variations
   * @example false
   */
  variation?: boolean;
}

export interface ProductMetaDto {
  /** @example "custom_field_key" */
  key: string;
  /** @example "Custom field value" */
  value: string;
}

export interface VariantAttributeDto {
  /** @example "Dose" */
  name: string;
  /** @example "50mg" */
  value: string;
}

export interface CreateVariantDto {
  /** @example "Sildenafil - 4 Tabs Monthly" */
  name: string;
  /** @example "ED227G4T1M" */
  sku?: string;
  /** @example "Monthly supply (4 tablets)" */
  description?: string;
  /** @example "https://example.com/variant-image.jpg" */
  imageUrl?: string;
  /** @example 59.99 */
  price: number;
  /** @example 49.99 */
  salePrice?: number;
  /** @example 100 */
  stockQuantity?: number;
  /** @example true */
  manageStock?: boolean;
  /** @example "NO" */
  backorders?: "NO" | "NOTIFY" | "YES";
  /**
   * Minimum order quantity
   * @example 1
   */
  minQty?: number;
  /**
   * Maximum order quantity
   * @example 10
   */
  maxQty?: number;
  /** @example false */
  virtual?: boolean;
  /** @example false */
  downloadable?: boolean;
  /** @example false */
  soldIndividually?: boolean;
  taxStatus?: "TAXABLE" | "SHIPPING" | "NONE";
  /** @example "standard" */
  taxClass?: string;
  /** @example "prescriptions" */
  shippingClass?: string;
  /** @example 0.5 */
  weight?: number;
  /** @example 10.5 */
  length?: number;
  /** @example 5.2 */
  width?: number;
  /** @example 2.1 */
  height?: number;
  /**
   * Billing period (monthly, quarterly, etc.)
   * @example "MONTH"
   */
  subscriptionPeriod?: "DAY" | "WEEK" | "MONTH" | "YEAR";
  /**
   * Billing interval (1 for monthly, 3 for quarterly)
   * @example 1
   */
  subscriptionInterval?: number;
  /**
   * Subscription length in periods (0 = never expires)
   * @example 0
   */
  subscriptionLength?: number;
  /**
   * One-time sign-up fee
   * @example 0
   */
  subscriptionSignUpFee?: number;
  /**
   * Trial period length
   * @example 7
   */
  subscriptionTrialLength?: number;
  /** Trial period unit (day, week, month) */
  subscriptionTrialPeriod?: "DAY" | "WEEK" | "MONTH" | "YEAR";
  /** Variant-specific attributes (e.g., size, color, dose) */
  attributes?: VariantAttributeDto[];
  /** @example true */
  isActive?: boolean;
}

export interface CreateProductDto {
  /** @example "Premium ED Treatment" */
  name: string;
  /** @example "premium-ed-treatment" */
  slug: string;
  /** @example "Comprehensive erectile dysfunction treatment with proven results" */
  description?: string;
  /** @example "Effective ED medication" */
  shortDescription?: string;
  /** @example "SUBSCRIPTION" */
  type: "SIMPLE" | "VARIABLE" | "SUBSCRIPTION" | "VARIABLE_SUBSCRIPTION";
  /** @example "DRAFT" */
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  /** @example 99.99 */
  basePrice: number;
  /** @example 79.99 */
  salePrice?: number;
  /** @example "ED-PREMIUM-30" */
  sku?: string;
  /** @example true */
  trackInventory?: boolean;
  /** @example 100 */
  stockQuantity?: number;
  /** @example 10 */
  lowStockThreshold?: number;
  /** @example 0.5 */
  weight?: number;
  /** @example 10.5 */
  length?: number;
  /** @example 5.2 */
  width?: number;
  /** @example 2.1 */
  height?: number;
  /** @example "ED Treatment | Premium Quality" */
  metaTitle?: string;
  /** @example "High-quality erectile dysfunction treatment with proven effectiveness" */
  metaDescription?: string;
  /**
   * Whether product is featured
   * @example false
   */
  featured?: boolean;
  /**
   * Virtual product (no shipping)
   * @example false
   */
  virtual?: boolean;
  /**
   * Downloadable product
   * @example false
   */
  downloadable?: boolean;
  /**
   * Whether reviews are allowed
   * @example true
   */
  reviewsAllowed?: boolean;
  /** @example "TAXABLE" */
  taxStatus?: "TAXABLE" | "SHIPPING" | "NONE";
  /**
   * Tax class identifier
   * @example "standard"
   */
  taxClass?: string;
  /**
   * Whether shipping is required
   * @example true
   */
  shippingRequired?: boolean;
  /**
   * Shipping class
   * @example "prescriptions"
   */
  shippingClass?: string;
  /** @example "NO" */
  backorders?: "NO" | "NOTIFY" | "YES";
  /**
   * Total number of sales
   * @example 0
   */
  totalSales?: number;
  images?: ProductImageDto[];
  attributes?: ProductAttributeDto[];
  /** @example ["category-id-1","category-id-2"] */
  categoryIds?: string[];
  /** Custom metadata fields (FAQs, accordions, custom content, etc.) */
  metadata?: ProductMetaDto[];
  /** Product variants with individual subscription settings */
  variants?: CreateVariantDto[];
}

export interface UpdateProductDto {
  /** @example "Premium ED Treatment" */
  name?: string;
  /** @example "premium-ed-treatment" */
  slug?: string;
  /** @example "Comprehensive erectile dysfunction treatment with proven results" */
  description?: string;
  /** @example "Effective ED medication" */
  shortDescription?: string;
  /** @example "SUBSCRIPTION" */
  type?: "SIMPLE" | "VARIABLE" | "SUBSCRIPTION" | "VARIABLE_SUBSCRIPTION";
  /** @example "DRAFT" */
  status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  /** @example 99.99 */
  basePrice?: number;
  /** @example 79.99 */
  salePrice?: number;
  /** @example "ED-PREMIUM-30" */
  sku?: string;
  /** @example true */
  trackInventory?: boolean;
  /** @example 100 */
  stockQuantity?: number;
  /** @example 10 */
  lowStockThreshold?: number;
  /** @example 0.5 */
  weight?: number;
  /** @example 10.5 */
  length?: number;
  /** @example 5.2 */
  width?: number;
  /** @example 2.1 */
  height?: number;
  /** @example "ED Treatment | Premium Quality" */
  metaTitle?: string;
  /** @example "High-quality erectile dysfunction treatment with proven effectiveness" */
  metaDescription?: string;
  /**
   * Whether product is featured
   * @example false
   */
  featured?: boolean;
  /**
   * Virtual product (no shipping)
   * @example false
   */
  virtual?: boolean;
  /**
   * Downloadable product
   * @example false
   */
  downloadable?: boolean;
  /**
   * Whether reviews are allowed
   * @example true
   */
  reviewsAllowed?: boolean;
  /** @example "TAXABLE" */
  taxStatus?: "TAXABLE" | "SHIPPING" | "NONE";
  /**
   * Tax class identifier
   * @example "standard"
   */
  taxClass?: string;
  /**
   * Whether shipping is required
   * @example true
   */
  shippingRequired?: boolean;
  /**
   * Shipping class
   * @example "prescriptions"
   */
  shippingClass?: string;
  /** @example "NO" */
  backorders?: "NO" | "NOTIFY" | "YES";
  /**
   * Total number of sales
   * @example 0
   */
  totalSales?: number;
  images?: ProductImageDto[];
  attributes?: ProductAttributeDto[];
  /** @example ["category-id-1","category-id-2"] */
  categoryIds?: string[];
  /** Custom metadata fields (FAQs, accordions, custom content, etc.) */
  metadata?: ProductMetaDto[];
  /** Product variants with individual subscription settings */
  variants?: CreateVariantDto[];
}

export interface CreateCategoryDto {
  /** @example "Men's Health" */
  name: string;
  /** @example "mens-health" */
  slug: string;
  /** @example "Products for men's health and wellness" */
  description?: string;
  /** @example "https://example.com/category-image.jpg" */
  image?: string;
  /** @example "parent-category-id" */
  parentId?: string;
  /** @example true */
  isActive?: boolean;
  /** @example 1 */
  sortOrder?: number;
  /** @example "Men's Health Products | Best Prices" */
  metaTitle?: string;
  /** @example "Discover our wide range of men's health products" */
  metaDescription?: string;
}

export interface CreateOrderDto {
  /** Cart ID to create order from */
  cartId: string;
  /** Shipping address ID */
  shippingAddressId?: string;
  /** Billing address ID */
  billingAddressId?: string;
  /** Payment method ID */
  paymentMethodId?: string;
  /** Coupon code to apply */
  couponCode?: string;
  /** Guest email (required if not logged in) */
  guestEmail?: string;
}

export interface CancelOrderDto {
  /** Reason for cancellation */
  reason?: string;
}

export interface UpdateOrderStatusDto {
  /** New order status */
  status:
    | "PENDING"
    | "PROCESSING"
    | "MEDICAL_REVIEW"
    | "SHIPPED"
    | "CANCELLED"
    | "REFUNDED"
    | "FAILED"
    | "DRAFT"
    | "CANCELLATION_FEE"
    | "CONSULTATION_COMPLETE";
  /** Notes about the status change */
  notes?: string;
  /** Tracking number (when marking as shipped) */
  trackingNumber?: string;
}

export interface RefundOrderDto {
  /** Amount to refund (leave empty for full refund) */
  amount?: number;
  /** Reason for refund */
  reason: string;
  /**
   * Whether to refund shipping
   * @default false
   */
  refundShipping?: boolean;
}

export interface ShipOrderDto {
  /** Tracking number for shipment */
  trackingNumber?: string;
}

export interface AddToCartDto {
  /** Product ID */
  productId: string;
  /** Product variant ID */
  variantId?: string;
  /**
   * Quantity
   * @min 1
   * @default 1
   */
  quantity: number;
}

export interface UpdateCartItemDto {
  /**
   * New quantity
   * @min 0
   */
  quantity: number;
}

export interface ApplyCouponDto {
  /** Coupon code */
  couponCode: string;
}

export type CancelSubscriptionDto = object;
