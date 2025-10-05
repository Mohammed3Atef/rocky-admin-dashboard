"use client";

import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/FormInput";
import { ProductCategory, Category } from "@/lib/types";
import { getCategories, addCategory } from "@/lib/storage";
import { generateId, generateSlug } from "@/lib/generateId";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";

interface CategoriesTabProps {
  form: UseFormReturn<any>;
}

export function CategoriesTab({ form }: CategoriesTabProps) {
  const { watch, setValue } = form;
  const [availableCategories, setAvailableCategories] = useState<Category[]>(
    []
  );
  const [newCategoryName, setNewCategoryName] = useState("");
  const [showAddCategory, setShowAddCategory] = useState(false);

  const productCategories: ProductCategory[] = watch("categories") || [];
  const productId = watch("id") || "";

  useEffect(() => {
    setAvailableCategories(getCategories());
  }, []);

  const addProductCategory = (category: Category) => {
    const exists = productCategories.some(
      (pc) => pc.categoryId === category.id
    );
    if (exists) {
      toast.error("Category already added");
      return;
    }

    const newProductCategory: ProductCategory = {
      productId,
      categoryId: category.id,
      category,
    };

    setValue("categories", [...productCategories, newProductCategory]);
    toast.success("Category added");
  };

  const removeProductCategory = (categoryId: string) => {
    const updated = productCategories.filter(
      (pc) => pc.categoryId !== categoryId
    );
    setValue("categories", updated);
    toast.success("Category removed");
  };

  const createNewCategory = () => {
    if (!newCategoryName.trim()) {
      toast.error("Please enter a category name");
      return;
    }

    const newCategory: Category = {
      id: generateId(),
      name: newCategoryName,
      slug: generateSlug(newCategoryName),
    };

    addCategory(newCategory);
    setAvailableCategories([...availableCategories, newCategory]);
    addProductCategory(newCategory);
    setNewCategoryName("");
    setShowAddCategory(false);
    toast.success("Category created and added");
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          Product Categories
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Select categories for this product
        </p>
      </div>

      {/* Selected Categories */}
      {productCategories.length > 0 && (
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
            Selected Categories
          </h4>
          <div className="flex flex-wrap gap-2">
            {productCategories.map((pc) => (
              <span
                key={pc.categoryId}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-wp-blue text-white rounded-full text-sm"
              >
                {pc.category.name}
                <button
                  type="button"
                  onClick={() => removeProductCategory(pc.categoryId)}
                  className="hover:bg-wp-blue-dark rounded-full p-0.5"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Available Categories */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
          Available Categories
        </h4>
        <div className="flex flex-wrap gap-2">
          {availableCategories
            .filter(
              (cat) => !productCategories.some((pc) => pc.categoryId === cat.id)
            )
            .map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => addProductCategory(category)}
                className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-full text-sm transition-colors"
              >
                + {category.name}
              </button>
            ))}
        </div>
      </div>

      {/* Add New Category */}
      {showAddCategory ? (
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
            Create New Category
          </h4>
          <div className="flex gap-2">
            <Input
              placeholder="Category name"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  createNewCategory();
                }
              }}
            />
            <Button onClick={createNewCategory} size="sm">
              Create
            </Button>
            <Button
              onClick={() => {
                setShowAddCategory(false);
                setNewCategoryName("");
              }}
              variant="secondary"
              size="sm"
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <Button
          onClick={() => setShowAddCategory(true)}
          variant="secondary"
          size="sm"
          className="gap-2"
        >
          <PlusIcon className="h-4 w-4" />
          Create New Category
        </Button>
      )}
    </div>
  );
}
