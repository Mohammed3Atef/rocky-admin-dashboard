"use client";

import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/shared/Button";
import { Input, Select, Textarea } from "@/components/shared/FormInput";
import {
  ProductAttribute,
  AttributeOption,
  AttributeOptionVariant,
} from "@/lib/types";
import { generateId, generateSlug, generateSKU } from "@/lib/generateId";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";

interface DataTabProps {
  form: UseFormReturn<any>;
}

export function DataTab({ form }: DataTabProps) {
  const { watch, setValue } = form;
  const attributes: ProductAttribute[] = watch("attributes") || [];
  const productName = watch("name") || "Product";

  const addAttribute = () => {
    const newAttribute: ProductAttribute = {
      id: generateId(),
      productId: watch("id") || "",
      name: "",
      value: "",
      slug: "",
      position: attributes.length,
      visible: true,
      variation: true,
      options: [],
    };
    setValue("attributes", [...attributes, newAttribute]);
  };

  const removeAttribute = (index: number) => {
    const updated = attributes.filter((_, i) => i !== index);
    setValue("attributes", updated);
    toast.success("Attribute removed");
  };

  const updateAttribute = (
    index: number,
    field: keyof ProductAttribute,
    value: any
  ) => {
    const updated = [...attributes];
    updated[index] = { ...updated[index], [field]: value };

    // Auto-generate slug from name
    if (field === "name") {
      updated[index].slug = "pa_" + generateSlug(value);
    }

    setValue("attributes", updated);
  };

  const addOption = (attrIndex: number, optionValue: string) => {
    if (!optionValue.trim()) return;

    const updated = [...attributes];
    const option: AttributeOption = {
      value: optionValue.trim(),
      variants: [],
    };

    updated[attrIndex].options.push(option);
    setValue("attributes", updated);
  };

  const removeOption = (attrIndex: number, optionIndex: number) => {
    const updated = [...attributes];
    updated[attrIndex].options.splice(optionIndex, 1);
    setValue("attributes", updated);
  };

  const addVariant = (attrIndex: number, optionIndex: number) => {
    const updated = [...attributes];
    const option = updated[attrIndex].options[optionIndex];

    const variantName = `${productName} - ${option.value}`;
    const newVariant: AttributeOptionVariant = {
      id: generateId(),
      name: variantName,
      sku: generateSKU(productName, option.value),
      price: watch("basePrice") || "0",
      salePrice: null,
      stockQuantity: 1000,
      subscriptionPeriod: "MONTH",
      subscriptionInterval: 1,
      subscriptionSignUpFee: "0",
      subscriptionTrialLength: null,
      subscriptionTrialPeriod: null,
    };

    option.variants.push(newVariant);
    setValue("attributes", updated);
  };

  const removeVariant = (
    attrIndex: number,
    optionIndex: number,
    variantIndex: number
  ) => {
    const updated = [...attributes];
    updated[attrIndex].options[optionIndex].variants.splice(variantIndex, 1);
    setValue("attributes", updated);
  };

  const updateVariant = (
    attrIndex: number,
    optionIndex: number,
    variantIndex: number,
    field: keyof AttributeOptionVariant,
    value: any
  ) => {
    const updated = [...attributes];
    const variant =
      updated[attrIndex].options[optionIndex].variants[variantIndex];
    updated[attrIndex].options[optionIndex].variants[variantIndex] = {
      ...variant,
      [field]: value,
    };
    setValue("attributes", updated);
  };

  // Parse comma-separated values into options
  const parseAttributeValue = (attrIndex: number) => {
    const attr = attributes[attrIndex];
    if (!attr.value) return;

    const values = attr.value
      .split(",")
      .map((v) => v.trim())
      .filter((v) => v);
    const updated = [...attributes];
    updated[attrIndex].options = values.map((value) => ({
      value,
      variants: [],
    }));
    setValue("attributes", updated);
    toast.success("Options parsed from value");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Attributes & Variants
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Define product variations with subscription options
          </p>
        </div>
        <Button onClick={addAttribute} size="sm" className="gap-2">
          <PlusIcon className="h-4 w-4" />
          Add Attribute
        </Button>
      </div>

      {attributes.length === 0 ? (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-12 text-center">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white">
            No attributes defined
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Add attributes for variable products with multiple options
          </p>
          <Button onClick={addAttribute} className="mt-4" size="sm">
            <PlusIcon className="h-4 w-4 mr-2" />
            Add Attribute
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {attributes.map((attr, attrIndex) => (
            <div
              key={attr.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 space-y-4"
            >
              {/* Attribute Header */}
              <div className="flex items-start justify-between">
                <h4 className="text-md font-medium text-gray-900 dark:text-white">
                  Attribute #{attrIndex + 1}
                </h4>
                <button
                  type="button"
                  onClick={() => removeAttribute(attrIndex)}
                  className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>

              {/* Attribute Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Attribute Name"
                  placeholder="e.g., Tabs frequency"
                  value={attr.name}
                  onChange={(e) =>
                    updateAttribute(attrIndex, "name", e.target.value)
                  }
                />
                <Input
                  label="Slug"
                  placeholder="Auto-generated"
                  value={attr.slug}
                  onChange={(e) =>
                    updateAttribute(attrIndex, "slug", e.target.value)
                  }
                  helperText="Auto-generated from name"
                />
              </div>

              <div className="flex gap-4">
                <Input
                  label="Values (comma-separated)"
                  placeholder="e.g., 1 Tab, 2 Tabs, 3 tabs"
                  value={attr.value}
                  onChange={(e) =>
                    updateAttribute(attrIndex, "value", e.target.value)
                  }
                  helperText="Separate multiple values with commas"
                />
                <Button
                  type="button"
                  onClick={() => parseAttributeValue(attrIndex)}
                  variant="secondary"
                  size="sm"
                  className="self-end mb-6"
                >
                  Parse Options
                </Button>
              </div>

              {/* Options & Variants */}
              {attr.options.length > 0 && (
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                  <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                    Options & Variants
                  </h5>
                  <div className="space-y-4">
                    {attr.options.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-800"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {option.value}
                          </span>
                          <div className="flex gap-2">
                            <Button
                              type="button"
                              onClick={() => addVariant(attrIndex, optionIndex)}
                              size="sm"
                              variant="secondary"
                            >
                              + Add Variant
                            </Button>
                            <button
                              type="button"
                              onClick={() =>
                                removeOption(attrIndex, optionIndex)
                              }
                              className="text-gray-400 hover:text-red-600"
                            >
                              <XMarkIcon className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        {/* Variants */}
                        {option.variants.length > 0 && (
                          <div className="space-y-3 mt-3">
                            {option.variants.map((variant, variantIndex) => (
                              <div
                                key={variant.id}
                                className="border border-gray-300 dark:border-gray-600 rounded p-3 bg-white dark:bg-gray-900"
                              >
                                <div className="flex items-start justify-between mb-2">
                                  <span className="text-sm font-medium">
                                    Variant #{variantIndex + 1}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeVariant(
                                        attrIndex,
                                        optionIndex,
                                        variantIndex
                                      )
                                    }
                                    className="text-gray-400 hover:text-red-600"
                                  >
                                    <XMarkIcon className="h-4 w-4" />
                                  </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                                  <Input
                                    label="Name"
                                    value={variant.name}
                                    onChange={(e) =>
                                      updateVariant(
                                        attrIndex,
                                        optionIndex,
                                        variantIndex,
                                        "name",
                                        e.target.value
                                      )
                                    }
                                    className="text-sm"
                                  />
                                  <Input
                                    label="SKU"
                                    value={variant.sku}
                                    onChange={(e) =>
                                      updateVariant(
                                        attrIndex,
                                        optionIndex,
                                        variantIndex,
                                        "sku",
                                        e.target.value
                                      )
                                    }
                                    className="text-sm"
                                  />
                                  <Input
                                    label="Price"
                                    type="number"
                                    step="0.01"
                                    value={variant.price}
                                    onChange={(e) =>
                                      updateVariant(
                                        attrIndex,
                                        optionIndex,
                                        variantIndex,
                                        "price",
                                        e.target.value
                                      )
                                    }
                                    className="text-sm"
                                  />
                                  <Input
                                    label="Sale Price"
                                    type="number"
                                    step="0.01"
                                    value={variant.salePrice || ""}
                                    onChange={(e) =>
                                      updateVariant(
                                        attrIndex,
                                        optionIndex,
                                        variantIndex,
                                        "salePrice",
                                        e.target.value || null
                                      )
                                    }
                                    className="text-sm"
                                  />
                                  <Input
                                    label="Stock"
                                    type="number"
                                    value={variant.stockQuantity}
                                    onChange={(e) =>
                                      updateVariant(
                                        attrIndex,
                                        optionIndex,
                                        variantIndex,
                                        "stockQuantity",
                                        parseInt(e.target.value)
                                      )
                                    }
                                    className="text-sm"
                                  />
                                  <Select
                                    label="Period"
                                    value={
                                      variant.subscriptionPeriod || "MONTH"
                                    }
                                    onChange={(e) =>
                                      updateVariant(
                                        attrIndex,
                                        optionIndex,
                                        variantIndex,
                                        "subscriptionPeriod",
                                        e.target.value
                                      )
                                    }
                                    options={[
                                      { value: "MONTH", label: "Month" },
                                      { value: "YEAR", label: "Year" },
                                      { value: "WEEK", label: "Week" },
                                      { value: "DAY", label: "Day" },
                                    ]}
                                  />
                                  <Input
                                    label="Interval"
                                    type="number"
                                    value={variant.subscriptionInterval || 1}
                                    onChange={(e) =>
                                      updateVariant(
                                        attrIndex,
                                        optionIndex,
                                        variantIndex,
                                        "subscriptionInterval",
                                        parseInt(e.target.value)
                                      )
                                    }
                                    className="text-sm"
                                    helperText="e.g., 1=Monthly, 3=Quarterly"
                                  />
                                  <Input
                                    label="Sign-Up Fee"
                                    type="number"
                                    step="0.01"
                                    value={variant.subscriptionSignUpFee}
                                    onChange={(e) =>
                                      updateVariant(
                                        attrIndex,
                                        optionIndex,
                                        variantIndex,
                                        "subscriptionSignUpFee",
                                        e.target.value
                                      )
                                    }
                                    className="text-sm"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
        <p>💡 Tips:</p>
        <ul className="list-disc list-inside pl-2">
          <li>
            Enter attribute values separated by commas, then click "Parse
            Options"
          </li>
          <li>
            Each option can have multiple variants (e.g., Monthly and Quarterly
            subscriptions)
          </li>
          <li>
            Subscription interval: 1 = Monthly, 3 = Quarterly, 12 = Yearly
          </li>
        </ul>
      </div>
    </div>
  );
}
