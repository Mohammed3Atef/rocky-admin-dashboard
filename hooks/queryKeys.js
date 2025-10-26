/**
 * Query Keys Factory
 * Centralized query key management for React Query
 */

export const queryKeys = {
  // Products
  products: {
    all: ["products"],
    lists: () => [...queryKeys.products.all, "list"],
    list: (filters) => [...queryKeys.products.lists(), filters],
    details: () => [...queryKeys.products.all, "detail"],
    detail: (id) => [...queryKeys.products.details(), id],
  },

  // Categories
  categories: {
    all: ["categories"],
    lists: () => [...queryKeys.categories.all, "list"],
    list: (filters) => [...queryKeys.categories.lists(), filters],
    details: () => [...queryKeys.categories.all, "detail"],
    detail: (id) => [...queryKeys.categories.details(), id],
  },

  // Orders
  orders: {
    all: ["orders"],
    lists: () => [...queryKeys.orders.all, "list"],
    list: (filters) => [...queryKeys.orders.lists(), filters],
    details: () => [...queryKeys.orders.all, "detail"],
    detail: (id) => [...queryKeys.orders.details(), id],
  },

  // Posts
  posts: {
    all: ["posts"],
    lists: () => [...queryKeys.posts.all, "list"],
    list: (filters) => [...queryKeys.posts.lists(), filters],
    details: () => [...queryKeys.posts.all, "detail"],
    detail: (id) => [...queryKeys.posts.details(), id],
  },

  // Cart
  cart: {
    all: ["cart"],
    current: () => [...queryKeys.cart.all, "current"],
  },

  // Users
  users: {
    all: ["users"],
    lists: () => [...queryKeys.users.all, "list"],
    list: (filters) => [...queryKeys.users.lists(), filters],
    details: () => [...queryKeys.users.all, "detail"],
    detail: (id) => [...queryKeys.users.details(), id],
    profile: () => [...queryKeys.users.all, "profile"],
  },

  // Search
  search: {
    all: ["search"],
    products: (query) => [...queryKeys.search.all, "products", query],
  },
};

export default queryKeys;
