"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { Input } from "@/components/shared/FormInput";
import { Modal } from "@/components/shared/Modal";
import { getCategories, saveCategories } from "@/lib/storage";
import { Category } from "@/lib/types";
import { generateId, generateSlug } from "@/lib/generateId";
import { PlusIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({ name: "", slug: "" });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    setCategories(getCategories());
  };

  const openModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({ name: category.name, slug: category.slug });
    } else {
      setEditingCategory(null);
      setFormData({ name: "", slug: "" });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData({ name: "", slug: "" });
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      toast.error("Please enter a category name");
      return;
    }

    const slug = formData.slug || generateSlug(formData.name);

    if (editingCategory) {
      // Update
      const updated = categories.map((cat) =>
        cat.id === editingCategory.id
          ? { ...cat, name: formData.name, slug }
          : cat
      );
      saveCategories(updated);
      toast.success("Category updated");
    } else {
      // Create
      const newCategory: Category = {
        id: generateId(),
        name: formData.name,
        slug,
      };
      saveCategories([...categories, newCategory]);
      toast.success("Category created");
    }

    loadCategories();
    closeModal();
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      const filtered = categories.filter((cat) => cat.id !== id);
      saveCategories(filtered);
      loadCategories();
      toast.success("Category deleted");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Categories
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage product categories
          </p>
        </div>
        <Button onClick={() => openModal()} className="gap-2">
          <PlusIcon className="h-5 w-5" />
          Add Category
        </Button>
      </div>

      {/* Categories List */}
      <Card>
        <div className="overflow-x-auto">
          <table className="wp-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {categories.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-12">
                    <p className="text-gray-500 dark:text-gray-400">
                      No categories found. Create your first category!
                    </p>
                    <Button onClick={() => openModal()} className="mt-4">
                      <PlusIcon className="h-5 w-5 mr-2" />
                      Add Category
                    </Button>
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr
                    key={category.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <td>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {category.name}
                      </span>
                    </td>
                    <td>
                      <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                        {category.slug}
                      </span>
                    </td>
                    <td>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {category.id}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openModal(category)}
                        >
                          <PencilIcon className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            handleDelete(category.id, category.name)
                          }
                          className="text-red-600 hover:text-red-700"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingCategory ? "Edit Category" : "Add New Category"}
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {editingCategory ? "Update" : "Create"}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Category Name"
            placeholder="e.g., Men's Health"
            value={formData.name}
            onChange={(e) => {
              setFormData({
                name: e.target.value,
                slug: generateSlug(e.target.value),
              });
            }}
            required
          />
          <Input
            label="Slug"
            placeholder="Auto-generated from name"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            helperText="URL-friendly version of the name"
          />
        </div>
      </Modal>
    </div>
  );
}
