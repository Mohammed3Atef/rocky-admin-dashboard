/**
 * API Client Usage Examples
 * These examples show how to use the generated API client
 */

import apiClient, { apiFetch, handleApiError, TokenManager } from "./apiClient";

// ============================================
// AUTHENTICATION EXAMPLES
// ============================================

/**
 * Example: Login user
 */
export async function loginExample() {
  try {
    const response = await apiClient.login({
      email: "admin@rocky.com",
      password: "admin123",
    });

    const { access_token, refresh_token, user } = response.data;

    // Save tokens and user data
    TokenManager.saveTokens(access_token, refresh_token);
    TokenManager.saveUser(user);

    console.log("Login successful:", user);
    return user;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Login failed:", errorInfo.message);
    throw error;
  }
}

/**
 * Example: Register new user
 */
export async function registerExample() {
  try {
    const response = await apiClient.register({
      email: "newuser@example.com",
      password: "password123",
      first_name: "John",
      last_name: "Doe",
    });

    return response.data;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Registration failed:", errorInfo.message);
    throw error;
  }
}

/**
 * Example: Logout user
 */
export async function logoutExample() {
  try {
    await apiClient.logout();
    TokenManager.clearTokens();
    console.log("Logout successful");
  } catch (error) {
    // Clear tokens anyway
    TokenManager.clearTokens();
    console.error("Logout error:", error);
  }
}

// ============================================
// PRODUCTS EXAMPLES
// ============================================

/**
 * Example: Get all products
 */
export async function getProductsExample() {
  try {
    const response = await apiClient.findAll({
      page: 1,
      limit: 20,
      sort: "created_at:desc",
    });

    console.log("Products:", response.data);
    return response.data;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Failed to fetch products:", errorInfo.message);
    throw error;
  }
}

/**
 * Example: Get single product
 */
export async function getProductExample(productId) {
  try {
    const response = await apiClient.findOne(productId);
    console.log("Product details:", response.data);
    return response.data;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Failed to fetch product:", errorInfo.message);
    throw error;
  }
}

/**
 * Example: Create product (admin only)
 */
export async function createProductExample() {
  try {
    const response = await apiClient.create({
      name: "New Product",
      slug: "new-product",
      description: "This is a new product",
      short_description: "A great product",
      type: "simple",
      status: "draft",
      price: 29.99,
      currency: "USD",
      sku: "PROD-001",
      manage_stock: true,
      stock_quantity: 100,
      categories: [],
    });

    console.log("Product created:", response.data);
    return response.data;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Failed to create product:", errorInfo.message);
    throw error;
  }
}

// ============================================
// ORDERS EXAMPLES
// ============================================

/**
 * Example: Get user orders
 */
export async function getOrdersExample() {
  try {
    const response = await apiClient.getUserOrders();
    console.log("Orders:", response.data);
    return response.data;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Failed to fetch orders:", errorInfo.message);
    throw error;
  }
}

/**
 * Example: Create order
 */
export async function createOrderExample() {
  try {
    const response = await apiClient.createOrder({
      items: [
        {
          product_id: 1,
          variant_id: null,
          quantity: 2,
          price: 29.99,
        },
      ],
      shipping_address_id: 1,
      billing_address_id: 1,
      payment_method: "credit_card",
      shipping_method: "standard",
    });

    console.log("Order created:", response.data);
    return response.data;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Failed to create order:", errorInfo.message);
    throw error;
  }
}

// ============================================
// CART EXAMPLES
// ============================================

/**
 * Example: Get user cart
 */
export async function getCartExample() {
  try {
    const response = await apiClient.getCart();
    console.log("Cart:", response.data);
    return response.data;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Failed to fetch cart:", errorInfo.message);
    throw error;
  }
}

/**
 * Example: Add item to cart
 */
export async function addToCartExample(productId, quantity = 1) {
  try {
    const response = await apiClient.addToCart({
      product_id: productId,
      quantity: quantity,
    });

    console.log("Item added to cart:", response.data);
    return response.data;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Failed to add to cart:", errorInfo.message);
    throw error;
  }
}

// ============================================
// SEARCH EXAMPLES
// ============================================

/**
 * Example: Search products
 */
export async function searchProductsExample(query) {
  try {
    const response = await apiClient.searchProducts({
      q: query,
      filters: {
        type: ["simple", "variable"],
        status: ["published"],
      },
      sort: "name:asc",
      limit: 20,
    });

    console.log("Search results:", response.data);
    return response.data;
  } catch (error) {
    const errorInfo = handleApiError(error);
    console.error("Search failed:", errorInfo.message);
    throw error;
  }
}

// ============================================
// HELPER: Using apiFetch wrapper
// ============================================

/**
 * Example: Using apiFetch helper for cleaner code
 */
export async function getProductsWithHelper() {
  const products = await apiFetch(
    () => apiClient.findAll({ page: 1, limit: 20 }),
    {
      showError: true,
      defaultValue: [],
      onError: (error) => {
        console.error("Custom error handler:", error);
      },
    }
  );

  return products;
}
