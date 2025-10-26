/**
 * Product Form Example
 * Demonstrates usage of mutation hooks with form handling
 */

"use client";

import { useState, useEffect } from "react";
import { useProduct, useCreateProduct, useUpdateProduct } from "@/hooks/api";
import { useCategories } from "@/hooks/api";
import {
  Input,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  LoadingState,
  ErrorState,
} from "@/components/ui";

/**
 * Example form component for creating/editing products
 */
export default function ProductFormExample({ productId = null }) {
  const isEditMode = !!productId;

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    categoryId: "",
    stock: "",
    status: "active",
  });

  const [errors, setErrors] = useState({});

  // Fetch product if editing
  const {
    data: product,
    isLoading: isLoadingProduct,
    error: productError,
  } = useProduct(productId, { enabled: isEditMode });

  // Fetch categories for dropdown
  const { data: categories, isLoading: isLoadingCategories } = useCategories();

  // Mutations
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  // Populate form when editing
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        description: product.description || "",
        price: product.price || "",
        categoryId: product.categoryId || "",
        stock: product.stock || "",
        status: product.status || "active",
      });
    }
  }, [product]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Validate form
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.price || formData.price <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    if (!formData.categoryId) {
      newErrors.categoryId = "Category is required";
    }

    if (!formData.stock || formData.stock < 0) {
      newErrors.stock = "Stock must be 0 or greater";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock, 10),
      };

      if (isEditMode) {
        await updateProduct.mutateAsync({ id: productId, data });
        alert("Product updated successfully!");
      } else {
        await createProduct.mutateAsync(data);
        alert("Product created successfully!");
        // Reset form
        setFormData({
          name: "",
          description: "",
          price: "",
          categoryId: "",
          stock: "",
          status: "active",
        });
      }
    } catch (error) {
      console.error("Failed to save product:", error);
      alert("Failed to save product. Please try again.");
    }
  };

  // Loading state
  if (isEditMode && isLoadingProduct) {
    return <LoadingState message="Loading product..." />;
  }

  // Error state
  if (isEditMode && productError) {
    return (
      <ErrorState
        title="Failed to load product"
        description={productError.message}
      />
    );
  }

  const isSaving = createProduct.isLoading || updateProduct.isLoading;

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>
            {isEditMode ? "Edit Product" : "Create New Product"}
          </CardTitle>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent>
            <div className="space-y-4">
              {/* Name */}
              <Input
                label="Product Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                required
                placeholder="Enter product name"
              />

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-admin-text mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight sm:text-sm"
                  placeholder="Enter product description"
                />
              </div>

              {/* Price */}
              <Input
                label="Price"
                name="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                error={errors.price}
                required
                placeholder="0.00"
              />

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-admin-text mb-1">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight sm:text-sm ${
                    errors.categoryId ? "border-red-500" : "border-gray-300"
                  }`}
                  disabled={isLoadingCategories}
                >
                  <option value="">Select a category</option>
                  {categories?.data?.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                {errors.categoryId && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.categoryId}
                  </p>
                )}
              </div>

              {/* Stock */}
              <Input
                label="Stock"
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                error={errors.stock}
                required
                placeholder="0"
              />

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-admin-text mb-1">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight sm:text-sm"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
          </CardContent>

          <CardFooter>
            <Button
              type="button"
              variant="secondary"
              onClick={() => window.history.back()}
            >
              Cancel
            </Button>
            <Button type="submit" loading={isSaving} disabled={isSaving}>
              {isEditMode ? "Update Product" : "Create Product"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
