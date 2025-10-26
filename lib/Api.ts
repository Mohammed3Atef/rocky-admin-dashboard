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

import {
  AddToCartDto,
  AdminCreateUserDto,
  AdminUpdateUserDto,
  ApplyCouponDto,
  AssignRolesDto,
  CancelOrderDto,
  CancelSubscriptionDto,
  ChangePasswordDto,
  CreateAddressDto,
  CreateCategoryDto,
  CreateOrderDto,
  CreateProductDto,
  LoginDto,
  RefreshTokenDto,
  RefundOrderDto,
  RegisterDto,
  ShipOrderDto,
  UpdateAddressDto,
  UpdateCartItemDto,
  UpdateOrderStatusDto,
  UpdatePreferencesDto,
  UpdateProductDto,
  UpdateProfileDto,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Api<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Performs health checks on all critical system components: **Checked Components:** - **Database**: PostgreSQL connection and query test - **Redis**: Cache server connectivity - **Memory**: Heap and RSS memory usage - **Storage**: Disk space availability **Health Status:** - **up**: Component is healthy - **down**: Component has issues Returns HTTP 200 if all components healthy, HTTP 503 if any component fails.
   *
   * @tags health
   * @name Check
   * @summary Comprehensive health check
   * @request GET:/api/v1/health
   */
  check = (params: RequestParams = {}) =>
    this.http.request<any, any>({
      path: `/api/v1/health`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags health
   * @name Ready
   * @summary Readiness probe
   * @request GET:/api/v1/health/ready
   */
  ready = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/health/ready`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags health
   * @name Live
   * @summary Liveness probe
   * @request GET:/api/v1/health/live
   */
  live = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/health/live`,
      method: "GET",
      ...params,
    });
  /**
   * @description Authenticate user with email and password credentials. **Returns:** - Access token (JWT) - expires in 24 hours - Refresh token - expires in 7 days - User profile information **Test Credentials:** - Email: admin@rocky.com - Password: admin123
   *
   * @tags auth
   * @name Login
   * @summary Traditional email/password login
   * @request POST:/api/v1/auth/login
   */
  login = (data: LoginDto, params: RequestParams = {}) =>
    this.http.request<any, any>({
      path: `/api/v1/auth/login`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags auth
   * @name Register
   * @summary User registration
   * @request POST:/api/v1/auth/register
   */
  register = (data: RegisterDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/auth/register`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags auth
   * @name Refresh
   * @summary Refresh access token
   * @request POST:/api/v1/auth/refresh
   */
  refresh = (data: RefreshTokenDto, params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/auth/refresh`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Redirects user to Google OAuth consent screen for authentication. **Flow:** 1. User visits this endpoint 2. Redirects to Google OAuth 3. User authenticates with Google 4. Google redirects to callback URL with authorization code 5. Backend exchanges code for user info and creates/links account 6. User redirected to frontend with JWT tokens **Setup Required:** - Configure GOOGLE_CLIENT_ID in environment - Configure GOOGLE_CLIENT_SECRET in environment - Set redirect URI in Google Console: http://localhost:3000/api/v1/auth/google/callback
   *
   * @tags auth
   * @name GoogleAuth
   * @summary Initiate Google OAuth login
   * @request GET:/api/v1/auth/google
   */
  googleAuth = (params: RequestParams = {}) =>
    this.http.request<any, void>({
      path: `/api/v1/auth/google`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags auth
   * @name GoogleAuthRedirect
   * @summary Google OAuth callback
   * @request GET:/api/v1/auth/google/callback
   */
  googleAuthRedirect = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/auth/google/callback`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags auth
   * @name FacebookAuth
   * @summary Facebook OAuth login
   * @request GET:/api/v1/auth/facebook
   */
  facebookAuth = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/auth/facebook`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags auth
   * @name FacebookAuthRedirect
   * @summary Facebook OAuth callback
   * @request GET:/api/v1/auth/facebook/callback
   */
  facebookAuthRedirect = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/auth/facebook/callback`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags auth
   * @name GetProfile
   * @summary Get user profile
   * @request GET:/api/v1/auth/profile
   * @secure
   */
  getProfile = (params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/auth/profile`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags auth
   * @name Logout
   * @summary User logout
   * @request POST:/api/v1/auth/logout
   * @secure
   */
  logout = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/auth/logout`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * @description Retrieve the authenticated user's profile information including addresses and roles
   *
   * @tags users
   * @name GetProfile2
   * @summary Get current user profile
   * @request GET:/api/v1/users/profile
   * @originalName getProfile
   * @duplicate
   * @secure
   */
  getProfile2 = (params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/profile`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Update the authenticated user's profile information such as name, phone, date of birth, etc.
   *
   * @tags users
   * @name UpdateProfile
   * @summary Update user profile
   * @request PATCH:/api/v1/users/profile
   * @secure
   */
  updateProfile = (data: UpdateProfileDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/profile`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Update the authenticated user's preferences including marketing opt-ins and notification settings
   *
   * @tags users
   * @name UpdatePreferences
   * @summary Update user preferences
   * @request PATCH:/api/v1/users/preferences
   * @secure
   */
  updatePreferences = (
    data: UpdatePreferencesDto,
    params: RequestParams = {},
  ) =>
    this.http.request<void, void>({
      path: `/api/v1/users/preferences`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Change the authenticated user's password. Requires current password for verification.
   *
   * @tags users
   * @name ChangePassword
   * @summary Change password
   * @request POST:/api/v1/users/change-password
   * @secure
   */
  changePassword = (data: ChangePasswordDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/change-password`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Retrieve all orders for the authenticated user
   *
   * @tags users
   * @name GetUserOrders
   * @summary Get user orders
   * @request GET:/api/v1/users/orders
   * @secure
   */
  getUserOrders = (params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/orders`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Retrieve all active and past subscriptions for the authenticated user
   *
   * @tags users
   * @name GetUserSubscriptions
   * @summary Get user subscriptions
   * @request GET:/api/v1/users/subscriptions
   * @secure
   */
  getUserSubscriptions = (params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/subscriptions`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Send an email verification link to the user's email address
   *
   * @tags users
   * @name RequestEmailVerification
   * @summary Request email verification
   * @request POST:/api/v1/users/verify-email
   * @secure
   */
  requestEmailVerification = (params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/verify-email`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * @description Verify the user's email address using the token sent via email
   *
   * @tags users
   * @name VerifyEmail
   * @summary Verify email with token
   * @request POST:/api/v1/users/verify-email/{token}
   * @secure
   */
  verifyEmail = (token: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/verify-email/${token}`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * @description Soft delete the authenticated user's account. The account will be deactivated but data is retained.
   *
   * @tags users
   * @name DeleteAccount
   * @summary Delete account
   * @request DELETE:/api/v1/users/account
   * @secure
   */
  deleteAccount = (params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/account`,
      method: "DELETE",
      secure: true,
      ...params,
    });
  /**
   * @description Create a new shipping or billing address for the authenticated user
   *
   * @tags addresses
   * @name Create
   * @summary Create a new address
   * @request POST:/api/v1/users/addresses
   * @secure
   */
  create = (data: CreateAddressDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/addresses`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Retrieve all addresses for the authenticated user
   *
   * @tags addresses
   * @name FindAll
   * @summary Get all addresses
   * @request GET:/api/v1/users/addresses
   * @secure
   */
  findAll = (params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/addresses`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Retrieve a specific address by ID for the authenticated user
   *
   * @tags addresses
   * @name FindOne
   * @summary Get address by ID
   * @request GET:/api/v1/users/addresses/{id}
   * @secure
   */
  findOne = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/addresses/${id}`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Update an existing address for the authenticated user
   *
   * @tags addresses
   * @name Update
   * @summary Update an address
   * @request PATCH:/api/v1/users/addresses/{id}
   * @secure
   */
  update = (id: string, data: UpdateAddressDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/addresses/${id}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Delete an address for the authenticated user
   *
   * @tags addresses
   * @name Delete
   * @summary Delete an address
   * @request DELETE:/api/v1/users/addresses/{id}
   * @secure
   */
  delete = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/addresses/${id}`,
      method: "DELETE",
      secure: true,
      ...params,
    });
  /**
   * @description Set an address as the default for its type (shipping or billing)
   *
   * @tags addresses
   * @name SetDefault
   * @summary Set address as default
   * @request POST:/api/v1/users/addresses/{id}/set-default
   * @secure
   */
  setDefault = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/users/addresses/${id}/set-default`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * @description Get a paginated list of all users with filtering and search capabilities. Admin access required.
   *
   * @tags admin/users
   * @name FindAll2
   * @summary List all users (Admin)
   * @request GET:/api/v1/admin/users
   * @originalName findAll
   * @duplicate
   * @secure
   */
  findAll2 = (
    query?: {
      /**
       * Search by email, first name, or last name
       * @example "john"
       */
      search?: string;
      /**
       * Filter by role
       * @example "CUSTOMER"
       */
      role?: "SUPER_ADMIN" | "ADMIN" | "CUSTOMER";
      /**
       * Filter by active status
       * @example true
       */
      isActive?: boolean;
      /**
       * Sort field
       * @example "createdAt"
       */
      sortBy?: "createdAt" | "email" | "firstName" | "lastName" | "lastLoginAt";
      /**
       * Sort order
       * @example "desc"
       */
      sortOrder?: "asc" | "desc";
      /**
       * Number of results to return
       * @min 1
       * @max 100
       * @example 20
       */
      limit?: number;
      /**
       * Number of results to skip
       * @min 0
       * @example 0
       */
      offset?: number;
    },
    params: RequestParams = {},
  ) =>
    this.http.request<
      {
        users?: object[];
        pagination?: {
          total?: number;
          limit?: number;
          offset?: number;
          pages?: number;
        };
      },
      void
    >({
      path: `/api/v1/admin/users`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create a new user account with specified roles. Admin access required.
   *
   * @tags admin/users
   * @name Create2
   * @summary Create a new user (Admin)
   * @request POST:/api/v1/admin/users
   * @originalName create
   * @duplicate
   * @secure
   */
  create2 = (data: AdminCreateUserDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/users`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Retrieve detailed information about a specific user. Admin access required.
   *
   * @tags admin/users
   * @name FindOne2
   * @summary Get user by ID (Admin)
   * @request GET:/api/v1/admin/users/{id}
   * @originalName findOne
   * @duplicate
   * @secure
   */
  findOne2 = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/users/${id}`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Update user information including roles and active status. Admin access required.
   *
   * @tags admin/users
   * @name Update2
   * @summary Update a user (Admin)
   * @request PATCH:/api/v1/admin/users/{id}
   * @originalName update
   * @duplicate
   * @secure
   */
  update2 = (
    id: string,
    data: AdminUpdateUserDto,
    params: RequestParams = {},
  ) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/users/${id}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Soft delete a user account. The account will be deactivated. Admin access required.
   *
   * @tags admin/users
   * @name Delete2
   * @summary Delete a user (Admin)
   * @request DELETE:/api/v1/admin/users/{id}
   * @originalName delete
   * @duplicate
   * @secure
   */
  delete2 = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/users/${id}`,
      method: "DELETE",
      secure: true,
      ...params,
    });
  /**
   * @description Assign one or more roles to a user. This replaces all existing role assignments. Admin access required.
   *
   * @tags admin/users
   * @name AssignRoles
   * @summary Assign roles to user (Admin)
   * @request POST:/api/v1/admin/users/{id}/roles
   * @secure
   */
  assignRoles = (
    id: string,
    data: AssignRolesDto,
    params: RequestParams = {},
  ) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/users/${id}/roles`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Retrieve all roles assigned to a specific user. Admin access required.
   *
   * @tags admin/users
   * @name GetUserRoles
   * @summary Get user roles (Admin)
   * @request GET:/api/v1/admin/users/{id}/roles
   * @secure
   */
  getUserRoles = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/users/${id}/roles`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Remove a specific role assignment from a user. Admin access required.
   *
   * @tags admin/users
   * @name RemoveRole
   * @summary Remove role from user (Admin)
   * @request DELETE:/api/v1/admin/users/{id}/roles/{roleId}
   * @secure
   */
  removeRole = (id: string, roleId: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/users/${id}/roles/${roleId}`,
      method: "DELETE",
      secure: true,
      ...params,
    });
  /**
   * @description Retrieve all permissions granted to a user through their roles. Admin access required.
   *
   * @tags admin/users
   * @name GetUserPermissions
   * @summary Get user permissions (Admin)
   * @request GET:/api/v1/admin/users/{id}/permissions
   * @secure
   */
  getUserPermissions = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/users/${id}/permissions`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Create a new product with conditional field requirements based on product type. ## Product Types & Required Fields ### 1. SIMPLE Products **Use Case**: Basic one-time purchase products (single items, digital downloads) **Required Fields**: name, slug, type, basePrice **Optional Fields**: salePrice, description, images, metadata **NOT Required**: attributes, variants, subscription settings ### 2. VARIABLE Products **Use Case**: Products with variants (size, color, material) - one-time purchase **Required Fields**: name, slug, type, basePrice, attributes[], variants[] **Optional Fields**: salePrice, description, images, metadata **NOT Required**: subscription settings **Workflow**: 1. Define attributes (e.g., "Size", "Color") 2. Generate variations from attribute combinations 3. Set pricing for each variant ### 3. SUBSCRIPTION Products **Use Case**: Recurring billing products (monthly boxes, services) **Required Fields**: name, slug, type, basePrice, subscription settings **Optional Fields**: salePrice, description, images, metadata **NOT Required**: attributes, variants **Subscription Settings**: period, interval, length, signUpFee, trial settings ### 4. VARIABLE_SUBSCRIPTION Products **Use Case**: Subscriptions with multiple options (medication dosages, box sizes) **Required Fields**: name, slug, type, basePrice, attributes[], variants[] **Optional Fields**: salePrice, description, images, metadata **Workflow**: 1. Define attributes (e.g., "Dosage", "Supply Type") 2. Generate variations from attribute combinations 3. Set subscription pricing and settings for each variant ## Field Conditions **Attributes Array**: Required only for VARIABLE and VARIABLE_SUBSCRIPTION **Variants Array**: Required only for VARIABLE and VARIABLE_SUBSCRIPTION **Subscription Settings**: Required only for SUBSCRIPTION and VARIABLE_SUBSCRIPTION ## Key Features - **Conditional Validation**: Fields are required/optional based on product type - **Variant-Level Subscription**: Each variant can have unique subscription settings - **Automatic Variation Generation**: Create all combinations from attributes - **Hierarchical Response**: Attributes show options with associated variants - **Flexible Metadata**: Support for FAQs, accordions, custom content ## Subscription Settings (per variant for VARIABLE_SUBSCRIPTION) - subscriptionPeriod: DAY, WEEK, MONTH, YEAR - subscriptionInterval: Every N periods (e.g., "every 3rd month" = 3) - subscriptionSignUpFee: One-time setup fee - subscriptionTrialLength: Trial period length - subscriptionTrialPeriod: Trial period unit
   *
   * @tags products
   * @name Create3
   * @summary Create a new product with variants
   * @request POST:/api/v1/products
   * @originalName create
   * @duplicate
   * @secure
   */
  create3 = (data: CreateProductDto, params: RequestParams = {}) =>
    this.http.request<any, any>({
      path: `/api/v1/products`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Retrieve products with advanced filtering and pagination options: **Filtering Options:** - **search**: Full-text search across name, description, SKU - **type**: Filter by product type (SIMPLE, VARIABLE, SUBSCRIPTION, VARIABLE_SUBSCRIPTION) - **status**: Filter by status (DRAFT, PUBLISHED, ARCHIVED) - **categoryId**: Filter by specific category - **price range**: Filter by minimum and maximum price - **stock**: Filter by stock availability - **featured**: Filter by featured products (true/false) - **virtual**: Filter by virtual products (true/false) - **shippingClass**: Filter by shipping class **Sorting Options:** - **name**: Alphabetical sorting - **price**: Price-based sorting - **createdAt**: Date-based sorting (default) - **totalSales**: Sort by sales volume **Response includes:** - Hierarchical attribute structure (attribute -> options -> variants) - Variant-level subscription settings - Product metadata and images - Category relationships
   *
   * @tags products
   * @name FindAll3
   * @summary Get all products with filtering and pagination
   * @request GET:/api/v1/products
   * @originalName findAll
   * @duplicate
   */
  findAll3 = (
    query?: {
      /**
       * @min 1
       * @example 1
       */
      page?: number;
      /**
       * @min 1
       * @max 100
       * @example 10
       */
      limit?: number;
      /** @example "ed treatment" */
      search?: string;
      type?: "SIMPLE" | "VARIABLE" | "SUBSCRIPTION" | "VARIABLE_SUBSCRIPTION";
      status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
      /** @example "category-id" */
      categoryId?: string;
      /** @example "name" */
      sortBy?: "name" | "price" | "createdAt";
      /** @example "desc" */
      sortOrder?: "asc" | "desc";
      /** @example 0 */
      minPrice?: number;
      /** @example 1000 */
      maxPrice?: number;
      /** @example true */
      inStock?: boolean;
      /** @example "tag1,tag2" */
      tags?: string;
      /**
       * Filter by featured products
       * @example true
       */
      featured?: boolean;
      /**
       * Filter by virtual products
       * @example false
       */
      virtual?: boolean;
      /**
       * Filter by shipping class
       * @example "prescriptions"
       */
      shippingClass?: string;
    },
    params: RequestParams = {},
  ) =>
    this.http.request<any, any>({
      path: `/api/v1/products`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags products
   * @name Search
   * @summary Search products by query
   * @request GET:/api/v1/products/search
   */
  search = (
    query: {
      /** Search query */
      q: string;
      /** @example 10 */
      limit?: number;
    },
    params: RequestParams = {},
  ) =>
    this.http.request<void, any>({
      path: `/api/v1/products/search`,
      method: "GET",
      query: query,
      ...params,
    });
  /**
   * @description Retrieve a single product with full details including hierarchical attribute structure and variant-level subscription settings
   *
   * @tags products
   * @name FindOne3
   * @summary Get product by ID or slug
   * @request GET:/api/v1/products/{id}
   * @originalName findOne
   * @duplicate
   */
  findOne3 = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/products/${id}`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags products
   * @name Update3
   * @summary Update product by ID
   * @request PATCH:/api/v1/products/{id}
   * @originalName update
   * @duplicate
   * @secure
   */
  update3 = (id: string, data: UpdateProductDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/products/${id}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags products
   * @name Remove
   * @summary Delete product by ID (soft delete)
   * @request DELETE:/api/v1/products/{id}
   * @secure
   */
  remove = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/products/${id}`,
      method: "DELETE",
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags products
   * @name UpdateStock
   * @summary Update product stock quantity
   * @request PATCH:/api/v1/products/{id}/stock
   * @secure
   */
  updateStock = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/products/${id}/stock`,
      method: "PATCH",
      secure: true,
      ...params,
    });
  /**
   * @description Retrieve all custom metadata fields (FAQs, accordions, custom content, etc.) for a specific product
   *
   * @tags products
   * @name GetProductMetadata
   * @summary Get all metadata for a product
   * @request GET:/api/v1/products/{id}/metadata
   */
  getProductMetadata = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/products/${id}/metadata`,
      method: "GET",
      ...params,
    });
  /**
   * @description Upsert a single metadata field. If the key exists, it will be updated; otherwise, it will be created.
   *
   * @tags products
   * @name UpsertProductMeta
   * @summary Create or update product metadata field
   * @request POST:/api/v1/products/{id}/metadata
   * @secure
   */
  upsertProductMeta = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/products/${id}/metadata`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags products
   * @name GetProductMetaByKey
   * @summary Get specific metadata field by key
   * @request GET:/api/v1/products/{id}/metadata/{key}
   */
  getProductMetaByKey = (id: string, key: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/products/${id}/metadata/${key}`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags products
   * @name DeleteProductMeta
   * @summary Delete specific metadata field
   * @request DELETE:/api/v1/products/{id}/metadata/{key}
   * @secure
   */
  deleteProductMeta = (id: string, key: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/products/${id}/metadata/${key}`,
      method: "DELETE",
      secure: true,
      ...params,
    });
  /**
   * @description Update multiple metadata fields at once. Useful for migrating from WordPress or bulk updates.
   *
   * @tags products
   * @name BulkUpdateProductMeta
   * @summary Bulk update product metadata
   * @request POST:/api/v1/products/{id}/metadata/bulk
   * @secure
   */
  bulkUpdateProductMeta = (id: string, params: RequestParams = {}) =>
    this.http.request<any, void>({
      path: `/api/v1/products/${id}/metadata/bulk`,
      method: "POST",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags categories
   * @name Create4
   * @summary Create a new category
   * @request POST:/api/v1/categories
   * @originalName create
   * @duplicate
   * @secure
   */
  create4 = (data: CreateCategoryDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/categories`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags categories
   * @name FindAll4
   * @summary Get all categories
   * @request GET:/api/v1/categories
   * @originalName findAll
   * @duplicate
   */
  findAll4 = (
    query?: {
      /** @example false */
      includeInactive?: boolean;
    },
    params: RequestParams = {},
  ) =>
    this.http.request<void, any>({
      path: `/api/v1/categories`,
      method: "GET",
      query: query,
      ...params,
    });
  /**
   * No description
   *
   * @tags categories
   * @name FindTree
   * @summary Get category tree structure
   * @request GET:/api/v1/categories/tree
   */
  findTree = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/categories/tree`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags categories
   * @name FindOne4
   * @summary Get category by ID or slug
   * @request GET:/api/v1/categories/{id}
   * @originalName findOne
   * @duplicate
   */
  findOne4 = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/categories/${id}`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags categories
   * @name Update4
   * @summary Update category by ID
   * @request PATCH:/api/v1/categories/{id}
   * @originalName update
   * @duplicate
   * @secure
   */
  update4 = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/categories/${id}`,
      method: "PATCH",
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags categories
   * @name Remove2
   * @summary Delete category by ID
   * @request DELETE:/api/v1/categories/{id}
   * @originalName remove
   * @duplicate
   * @secure
   */
  remove2 = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/categories/${id}`,
      method: "DELETE",
      secure: true,
      ...params,
    });
  /**
   * @description Advanced product search powered by Meilisearch with the following features: **Search Capabilities:** - **Full-text search**: Searches across product name, description, SKU - **Typo tolerance**: Finds results even with spelling mistakes - **Instant results**: Sub-millisecond response times - **Highlighted results**: Search terms highlighted in results **Advanced Filtering:** - **Product type**: Filter by SIMPLE, VARIABLE, SUBSCRIPTION types - **Categories**: Filter by one or multiple categories - **Price range**: Set minimum and maximum price bounds - **Stock status**: Show only in-stock items **Sorting Options:** - **Relevance**: Default sorting by search relevance - **Price**: Sort by price (ascending/descending) - **Name**: Alphabetical sorting - **Date**: Sort by creation date **Performance:** - Automatic fallback to database search if Meilisearch unavailable - Cached results for improved performance - Pagination support for large result sets
   *
   * @tags search
   * @name SearchProducts
   * @summary Search products using Meilisearch
   * @request GET:/api/v1/search/products
   */
  searchProducts = (
    query: {
      /** Search query */
      q: string;
      type?: "SIMPLE" | "VARIABLE" | "SUBSCRIPTION" | "VARIABLE_SUBSCRIPTION";
      /** Comma-separated category IDs */
      categoryIds?: string;
      /** @example 0 */
      minPrice?: number;
      /** @example 1000 */
      maxPrice?: number;
      /** @example true */
      inStock?: boolean;
      /** @example 20 */
      limit?: number;
      /** @example 0 */
      offset?: number;
      /** Sort by field:direction (e.g., basePrice:asc) */
      sort?: string;
    },
    params: RequestParams = {},
  ) =>
    this.http.request<any, any>({
      path: `/api/v1/search/products`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags search
   * @name ReindexProducts
   * @summary Reindex all products (Admin only)
   * @request POST:/api/v1/search/reindex
   * @secure
   */
  reindexProducts = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/search/reindex`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags search
   * @name GetSearchStats
   * @summary Get search index statistics (Admin only)
   * @request GET:/api/v1/search/stats
   * @secure
   */
  getSearchStats = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/search/stats`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Convert cart to order and create payment intent for authorization
   *
   * @tags orders
   * @name CreateOrder
   * @summary Create order from cart (Checkout)
   * @request POST:/api/v1/orders
   * @secure
   */
  createOrder = (data: CreateOrderDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/orders`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Get all orders for the authenticated user
   *
   * @tags orders
   * @name GetUserOrders2
   * @summary Get user orders
   * @request GET:/api/v1/orders
   * @originalName getUserOrders
   * @duplicate
   * @secure
   */
  getUserOrders2 = (
    query?: {
      /** Filter by order status */
      status?: (
        | "PENDING"
        | "PROCESSING"
        | "MEDICAL_REVIEW"
        | "SHIPPED"
        | "CANCELLED"
        | "REFUNDED"
        | "FAILED"
        | "DRAFT"
        | "CANCELLATION_FEE"
        | "CONSULTATION_COMPLETE"
      )[];
      /** Filter by user ID */
      userId?: string;
      /** Filter orders from this date */
      dateFrom?: string;
      /** Filter orders until this date */
      dateTo?: string;
      /** Search by order number or email */
      search?: string;
      /**
       * Sort by field
       * @default "createdAt"
       */
      sortBy?: string;
      /**
       * Sort order
       * @default "desc"
       */
      sortOrder?: "asc" | "desc";
      /**
       * Number of results to return
       * @default 20
       */
      limit?: number;
      /**
       * Number of results to skip
       * @default 0
       */
      offset?: number;
    },
    params: RequestParams = {},
  ) =>
    this.http.request<void, any>({
      path: `/api/v1/orders`,
      method: "GET",
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Get detailed information about a specific order
   *
   * @tags orders
   * @name GetOrder
   * @summary Get order by ID
   * @request GET:/api/v1/orders/{id}
   * @secure
   */
  getOrder = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/orders/${id}`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Get order details using the order number
   *
   * @tags orders
   * @name GetOrderByNumber
   * @summary Get order by order number
   * @request GET:/api/v1/orders/order-number/{orderNumber}
   * @secure
   */
  getOrderByNumber = (orderNumber: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/orders/order-number/${orderNumber}`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Cancel an order if it is in a cancellable state (PENDING, DRAFT, MEDICAL_REVIEW)
   *
   * @tags orders
   * @name CancelOrder
   * @summary Cancel order
   * @request POST:/api/v1/orders/{id}/cancel
   * @secure
   */
  cancelOrder = (
    id: string,
    data: CancelOrderDto,
    params: RequestParams = {},
  ) =>
    this.http.request<void, void>({
      path: `/api/v1/orders/${id}/cancel`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Get all orders with filtering and pagination
   *
   * @tags admin/orders
   * @name ListOrders
   * @summary List all orders (Admin)
   * @request GET:/api/v1/admin/orders
   * @secure
   */
  listOrders = (
    query?: {
      /** Filter by order status */
      status?: (
        | "PENDING"
        | "PROCESSING"
        | "MEDICAL_REVIEW"
        | "SHIPPED"
        | "CANCELLED"
        | "REFUNDED"
        | "FAILED"
        | "DRAFT"
        | "CANCELLATION_FEE"
        | "CONSULTATION_COMPLETE"
      )[];
      /** Filter by user ID */
      userId?: string;
      /** Filter orders from this date */
      dateFrom?: string;
      /** Filter orders until this date */
      dateTo?: string;
      /** Search by order number or email */
      search?: string;
      /**
       * Sort by field
       * @default "createdAt"
       */
      sortBy?: string;
      /**
       * Sort order
       * @default "desc"
       */
      sortOrder?: "asc" | "desc";
      /**
       * Number of results to return
       * @default 20
       */
      limit?: number;
      /**
       * Number of results to skip
       * @default 0
       */
      offset?: number;
    },
    params: RequestParams = {},
  ) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/orders`,
      method: "GET",
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Get detailed information about any order
   *
   * @tags admin/orders
   * @name GetOrder2
   * @summary Get order details (Admin)
   * @request GET:/api/v1/admin/orders/{id}
   * @originalName getOrder
   * @duplicate
   * @secure
   */
  getOrder2 = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/orders/${id}`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Update order status. When changing from MEDICAL_REVIEW to PROCESSING, payment will be automatically captured if the setting is enabled.
   *
   * @tags admin/orders
   * @name UpdateStatus
   * @summary Update order status (Admin)
   * @request PATCH:/api/v1/admin/orders/{id}/status
   * @secure
   */
  updateStatus = (
    id: string,
    data: UpdateOrderStatusDto,
    params: RequestParams = {},
  ) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/orders/${id}/status`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Create a full or partial refund for an order
   *
   * @tags admin/orders
   * @name RefundOrder
   * @summary Process refund (Admin)
   * @request POST:/api/v1/admin/orders/{id}/refund
   * @secure
   */
  refundOrder = (
    id: string,
    data: RefundOrderDto,
    params: RequestParams = {},
  ) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/orders/${id}/refund`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Update order status to SHIPPED and optionally add tracking number
   *
   * @tags admin/orders
   * @name ShipOrder
   * @summary Mark order as shipped (Admin)
   * @request POST:/api/v1/admin/orders/{id}/ship
   * @secure
   */
  shipOrder = (id: string, data: ShipOrderDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/orders/${id}/ship`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Retrieve payment intent information from Stripe
   *
   * @tags admin/orders
   * @name GetPaymentIntent
   * @summary Get Stripe Payment Intent details (Admin)
   * @request GET:/api/v1/admin/orders/{id}/payment-intent
   * @secure
   */
  getPaymentIntent = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/orders/${id}/payment-intent`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Manually capture a pre-authorized payment
   *
   * @tags admin/orders
   * @name CapturePayment
   * @summary Manually capture payment (Admin)
   * @request POST:/api/v1/admin/orders/{id}/capture
   * @secure
   */
  capturePayment = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/admin/orders/${id}/capture`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * @description Get cart for authenticated user or by session ID
   *
   * @tags cart
   * @name GetCart
   * @summary Get current cart
   * @request GET:/api/v1/cart
   */
  getCart = (
    query?: {
      /** Session ID for guest users */
      sessionId?: string;
    },
    params: RequestParams = {},
  ) =>
    this.http.request<void, any>({
      path: `/api/v1/cart`,
      method: "GET",
      query: query,
      ...params,
    });
  /**
   * @description Add a product (with optional variant) to the cart
   *
   * @tags cart
   * @name AddItem
   * @summary Add item to cart
   * @request POST:/api/v1/cart/items
   * @secure
   */
  addItem = (data: AddToCartDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/cart/items`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Update the quantity of a cart item. Set to 0 to remove item.
   *
   * @tags cart
   * @name UpdateItem
   * @summary Update cart item quantity
   * @request PATCH:/api/v1/cart/items/{id}
   * @secure
   */
  updateItem = (
    id: string,
    data: UpdateCartItemDto,
    params: RequestParams = {},
  ) =>
    this.http.request<void, void>({
      path: `/api/v1/cart/items/${id}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Remove a specific item from the cart
   *
   * @tags cart
   * @name RemoveItem
   * @summary Remove item from cart
   * @request DELETE:/api/v1/cart/items/{id}
   * @secure
   */
  removeItem = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/cart/items/${id}`,
      method: "DELETE",
      secure: true,
      ...params,
    });
  /**
   * @description Apply a discount coupon to the current cart
   *
   * @tags cart
   * @name ApplyCoupon
   * @summary Apply coupon to cart
   * @request POST:/api/v1/cart/coupon
   * @secure
   */
  applyCoupon = (data: ApplyCouponDto, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/cart/coupon`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Remove the applied coupon from the cart
   *
   * @tags cart
   * @name RemoveCoupon
   * @summary Remove coupon from cart
   * @request DELETE:/api/v1/cart/coupon
   * @secure
   */
  removeCoupon = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/cart/coupon`,
      method: "DELETE",
      secure: true,
      ...params,
    });
  /**
   * @description Check if cart is valid for checkout (stock availability, pricing, etc.)
   *
   * @tags cart
   * @name ValidateCart
   * @summary Validate cart for checkout
   * @request POST:/api/v1/cart/validate
   * @secure
   */
  validateCart = (params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/cart/validate`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * @description Get all subscriptions for the authenticated user
   *
   * @tags subscriptions
   * @name GetUserSubscriptions2
   * @summary Get user subscriptions
   * @request GET:/api/v1/subscriptions
   * @originalName getUserSubscriptions
   * @duplicate
   * @secure
   */
  getUserSubscriptions2 = (params: RequestParams = {}) =>
    this.http.request<void, any>({
      path: `/api/v1/subscriptions`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Get detailed information about a specific subscription
   *
   * @tags subscriptions
   * @name GetSubscription
   * @summary Get subscription by ID
   * @request GET:/api/v1/subscriptions/{id}
   * @secure
   */
  getSubscription = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/subscriptions/${id}`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * @description Cancel an active subscription
   *
   * @tags subscriptions
   * @name CancelSubscription
   * @summary Cancel subscription
   * @request POST:/api/v1/subscriptions/{id}/cancel
   * @secure
   */
  cancelSubscription = (
    id: string,
    data: CancelSubscriptionDto,
    params: RequestParams = {},
  ) =>
    this.http.request<void, void>({
      path: `/api/v1/subscriptions/${id}/cancel`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Temporarily pause an active subscription
   *
   * @tags subscriptions
   * @name PauseSubscription
   * @summary Pause subscription
   * @request POST:/api/v1/subscriptions/{id}/pause
   * @secure
   */
  pauseSubscription = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/subscriptions/${id}/pause`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * @description Resume a paused subscription
   *
   * @tags subscriptions
   * @name ResumeSubscription
   * @summary Resume subscription
   * @request POST:/api/v1/subscriptions/{id}/resume
   * @secure
   */
  resumeSubscription = (id: string, params: RequestParams = {}) =>
    this.http.request<void, void>({
      path: `/api/v1/subscriptions/${id}/resume`,
      method: "POST",
      secure: true,
      ...params,
    });
}
