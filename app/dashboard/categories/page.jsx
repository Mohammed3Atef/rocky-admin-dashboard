"use client";

// Force dynamic rendering
export const dynamic = "force-dynamic";

import { useState } from "react";
import {
  useCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from "@/hooks/api";
import {
  Table,
  Button,
  Input,
  Card,
  Modal,
  LoadingState,
  ErrorState,
  EmptyState,
} from "@/components/ui";

/**
 * Categories Page
 * Manage product categories with inline create/edit
 */
export default function CategoriesPage() {
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  // Fetch categories
  const { data: categories, isLoading, error, refetch } = useCategories();

  // Mutations
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  // Open modal for new category
  const handleOpenCreate = () => {
    setEditingCategory(null);
    setFormData({ name: "", description: "" });
    setErrors({});
    setIsModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name || "",
      description: category.description || "",
    });
    setErrors({});
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData({ name: "", description: "" });
    setErrors({});
  };

  // Handle form change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error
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
      newErrors.name = "Category name is required";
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
      if (editingCategory) {
        // Update existing category
        await updateCategory.mutateAsync({
          id: editingCategory.id,
          data: formData,
        });
      } else {
        // Create new category
        await createCategory.mutateAsync(formData);
      }

      handleCloseModal();
    } catch (error) {
      console.error("Failed to save category:", error);
      alert("Failed to save category. Please try again.");
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await deleteCategory.mutateAsync(id);
    } catch (error) {
      console.error("Failed to delete category:", error);
      alert("Failed to delete category. Please try again.");
    }
  };

  // Check if saving
  const isSaving = createCategory.isLoading || updateCategory.isLoading;

  // Loading state
  if (isLoading) {
    return <LoadingState message="Loading categories..." />;
  }

  // Error state
  if (error) {
    return (
      <ErrorState
        title="Failed to load categories"
        description={error.message}
        onRetry={refetch}
      />
    );
  }

  // Empty state
  if (!categories || categories.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-admin-text">Categories</h1>
          <Button onClick={handleOpenCreate}>Add Category</Button>
        </div>

        <Card>
          <EmptyState
            title="No categories yet"
            description="Get started by creating your first category"
            action={<Button onClick={handleOpenCreate}>Add Category</Button>}
          />
        </Card>

        {/* Create Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title="Add New Category"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Category Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              required
              placeholder="Enter category name"
            />

            <div>
              <label className="block text-sm font-medium text-admin-text mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight sm:text-sm"
                placeholder="Enter description (optional)"
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseModal}
              >
                Cancel
              </Button>
              <Button type="submit" loading={isSaving} disabled={isSaving}>
                Create
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    );
  }

  // Table columns
  const columns = [
    {
      key: "id",
      header: "ID",
      render: (value) => <span className="font-mono text-xs">#{value}</span>,
    },
    {
      key: "name",
      header: "Category Name",
      render: (value) => (
        <span className="font-medium text-admin-text">{value}</span>
      ),
    },
    {
      key: "description",
      header: "Description",
      render: (value) => (
        <span className="text-sm text-admin-textLight">
          {value || "No description"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      sortable: false,
      render: (value, row) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => handleOpenEdit(row)}
          >
            Edit
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => handleDelete(row.id)}
            loading={deleteCategory.isLoading}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-admin-text">Categories</h1>
          <p className="text-admin-textLight mt-1">Manage product categories</p>
        </div>
        <Button onClick={handleOpenCreate}>Add Category</Button>
      </div>

      {/* Table */}
      <Card noPadding>
        <Table columns={columns} data={categories} />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingCategory ? "Edit Category" : "Add New Category"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Category Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            required
            placeholder="Enter category name"
          />

          <div>
            <label className="block text-sm font-medium text-admin-text mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight sm:text-sm"
              placeholder="Enter description (optional)"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={handleCloseModal}
            >
              Cancel
            </Button>
            <Button type="submit" loading={isSaving} disabled={isSaving}>
              {editingCategory ? "Update" : "Create"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
