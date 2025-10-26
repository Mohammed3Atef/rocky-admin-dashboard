/**
 * API Hooks Index
 * Central export point for all API hooks
 */

// Products
export {
  useProducts,
  useProduct,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
  useSearchProducts,
  useBulkUpdateProducts,
} from "./useProducts";

// Orders
export {
  useOrders,
  useUserOrders,
  useOrder,
  useCreateOrder,
  useUpdateOrderStatus,
  useUpdateOrder,
  useCancelOrder,
  useDeleteOrder,
} from "./useOrders";

// Categories
export {
  useCategories,
  useCategory,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from "./useCategories";

// Cart
export {
  useCart,
  useAddToCart,
  useUpdateCartItem,
  useRemoveFromCart,
  useClearCart,
} from "./useCart";

// Posts
export {
  usePosts,
  usePost,
  useCreatePost,
  useUpdatePost,
  useDeletePost,
  usePublishPost,
  useUnpublishPost,
} from "./usePosts";

// Users
export {
  useUsers,
  useUser,
  useProfile,
  useCreateUser,
  useUpdateUser,
  useUpdateProfile,
  useDeleteUser,
  useChangePassword,
  useUploadAvatar,
} from "./useUsers";
