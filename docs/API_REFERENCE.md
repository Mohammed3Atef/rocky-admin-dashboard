# Rocky E-commerce API Reference

## Overview

This document provides a reference for the Rocky E-commerce API endpoints. The API client has been auto-generated from the OpenAPI specification.

**API Version:** 1.0.0  
**Base URL:** `https://rocky-be-production.up.railway.app/api/v1`

## Features

- **Multi-product types**: Simple, Variable, Subscription, Variable Subscription
- **Multi-currency**: CAD for Canada, USD for USA
- **Advanced search**: Meilisearch integration with filtering and sorting
- **OAuth2 authentication**: Google, Facebook, and traditional login
- **Product catalog**: Categories, variants, attributes, and inventory
- **Performance**: Redis caching and optimized queries

## Authentication

### Endpoints

- `POST /auth/login` - Email/password login
- `POST /auth/register` - User registration
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user
- `GET /auth/google` - Google OAuth
- `GET /auth/facebook` - Facebook OAuth

### Test Credentials

- **Email:** admin@rocky.com
- **Password:** admin123

### Usage in Client

```javascript
import apiClient, { TokenManager } from "@/lib/apiClient";

// Login
const response = await apiClient.login({
  email: "admin@rocky.com",
  password: "admin123",
});

// Save tokens
TokenManager.saveTokens(
  response.data.access_token,
  response.data.refresh_token
);
TokenManager.saveUser(response.data.user);
```

## Main Resources

### Products

- `GET /products` - List all products
- `GET /products/:id` - Get product details
- `POST /products` - Create product (admin)
- `PATCH /products/:id` - Update product (admin)
- `DELETE /products/:id` - Delete product (admin)

### Categories

- `GET /categories` - List all categories
- `GET /categories/:id` - Get category details
- `POST /categories` - Create category (admin)
- `PATCH /categories/:id` - Update category (admin)
- `DELETE /categories/:id` - Delete category (admin)

### Orders

- `GET /orders` - List user orders
- `GET /orders/:id` - Get order details
- `POST /orders` - Create order
- `PATCH /orders/:id/status` - Update order status (admin)
- `POST /orders/:id/cancel` - Cancel order
- `POST /orders/:id/ship` - Ship order (admin)
- `POST /orders/:id/refund` - Refund order (admin)

### Users

- `GET /users/profile` - Get current user profile
- `PATCH /users/profile` - Update profile
- `GET /users` - List all users (admin)
- `GET /users/:id` - Get user details (admin)
- `PATCH /users/:id` - Update user (admin)
- `DELETE /users/:id` - Delete user (admin)

### Addresses

- `GET /addresses` - List user addresses
- `POST /addresses` - Create address
- `PATCH /addresses/:id` - Update address
- `DELETE /addresses/:id` - Delete address

### Cart

- `GET /cart` - Get user cart
- `POST /cart/items` - Add item to cart
- `PATCH /cart/items/:id` - Update cart item
- `DELETE /cart/items/:id` - Remove from cart
- `DELETE /cart` - Clear cart
- `POST /cart/coupon` - Apply coupon code

### Search

- `GET /search/products` - Advanced product search with filters

### Subscriptions

- `GET /subscriptions` - List user subscriptions
- `GET /subscriptions/:id` - Get subscription details
- `POST /subscriptions/:id/cancel` - Cancel subscription

## Using the API Client

### Basic Usage

```javascript
import apiClient from "@/lib/apiClient";

// Get all products
const products = await apiClient.findAll();

// Get single product
const product = await apiClient.findOne(productId);

// Create product (admin only)
const newProduct = await apiClient.create({
  name: "New Product",
  description: "Product description",
  price: 29.99,
  // ... other fields
});
```

### With Error Handling

```javascript
import apiClient, { apiFetch, handleApiError } from "@/lib/apiClient";

try {
  const data = await apiFetch(() => apiClient.findAll());
  console.log("Products:", data);
} catch (error) {
  const errorInfo = handleApiError(error);
  console.error(errorInfo.error, errorInfo.message);
}
```

### With React Query (recommended)

```javascript
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";

function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await apiClient.findAll();
      return response.data;
    },
  });
}
```

## Generated Files

- `openapi.json` - Full OpenAPI specification
- `types/openapi.d.ts` - TypeScript type definitions
- `lib/Api.ts` - Generated API client class
- `lib/data-contracts.ts` - DTO and model types
- `lib/http-client.ts` - HTTP client implementation
- `lib/apiClient.js` - Wrapper with auth and error handling

## Regenerating API Types

When the API changes, regenerate types:

```bash
npm run gen:api
```

This will:

1. Fetch the latest OpenAPI spec
2. Generate updated TypeScript types
3. Generate updated API client

## Notes

- All authenticated endpoints require a valid JWT token
- Tokens are automatically added to requests via interceptors
- Token refresh is handled automatically on 401 errors
- Admin endpoints require appropriate role permissions
