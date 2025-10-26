"use client";

import { useState } from "react";
import { Button, Input } from "@/components/ui";
import { FormSection, FormField } from "../ProductFormTabs";

/**
 * Attributes Tab - Product Attributes and Variants
 * This handles the complex nested structure of attributes with variants
 */
export function AttributesTab({ formData, onChange, errors }) {
  const attributes = formData.attributes || [];
  const [newAttributeName, setNewAttributeName] = useState("");

  const handleAddAttribute = () => {
    if (!newAttributeName.trim()) return;

    const newAttribute = {
      id: `temp_${Date.now()}`,
      productId: formData.id || "temp",
      name: newAttributeName,
      value: "",
      slug: newAttributeName.toLowerCase().replace(/\s+/g, "-"),
      position: attributes.length,
      visible: true,
      variation: true,
      options: [],
    };

    onChange("attributes", [...attributes, newAttribute]);
    setNewAttributeName("");
  };

  const handleRemoveAttribute = (attributeId) => {
    onChange(
      "attributes",
      attributes.filter((attr) => attr.id !== attributeId)
    );
  };

  const handleAddAttributeOption = (attributeIndex, optionValue) => {
    if (!optionValue.trim()) return;

    const updatedAttributes = [...attributes];
    const attribute = updatedAttributes[attributeIndex];

    if (!attribute.options) {
      attribute.options = [];
    }

    attribute.options.push({
      value: optionValue,
      variants: [],
    });

    // Update the value field with all option values
    attribute.value = attribute.options.map((opt) => opt.value).join(", ");

    onChange("attributes", updatedAttributes);
  };

  const handleRemoveAttributeOption = (attributeIndex, optionIndex) => {
    const updatedAttributes = [...attributes];
    const attribute = updatedAttributes[attributeIndex];

    attribute.options.splice(optionIndex, 1);
    attribute.value = attribute.options.map((opt) => opt.value).join(", ");

    onChange("attributes", updatedAttributes);
  };

  return (
    <div className="space-y-6">
      <FormSection
        title="Product Attributes & Variants"
        description="Define product variations like size, color, subscription type, etc."
      >
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> For complex variant management with pricing
            and inventory, consider managing variants directly in your backend
            system. This interface provides basic attribute configuration.
          </p>
        </div>

        {/* Add New Attribute */}
        <div className="flex gap-2 mb-6">
          <Input
            placeholder="Attribute name (e.g., Tabs frequency, Subscription Type)"
            value={newAttributeName}
            onChange={(e) => setNewAttributeName(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddAttribute();
              }
            }}
          />
          <Button
            onClick={handleAddAttribute}
            disabled={!newAttributeName.trim()}
          >
            Add Attribute
          </Button>
        </div>

        {/* Existing Attributes */}
        {attributes.length > 0 ? (
          <div className="space-y-4">
            {attributes.map((attribute, attributeIndex) => (
              <AttributeCard
                key={attribute.id}
                attribute={attribute}
                attributeIndex={attributeIndex}
                onRemove={handleRemoveAttribute}
                onAddOption={handleAddAttributeOption}
                onRemoveOption={handleRemoveAttributeOption}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
              />
            </svg>
            <p className="mt-2 text-sm text-admin-textLight">
              No attributes defined yet. Add attributes above to create product
              variations.
            </p>
          </div>
        )}
      </FormSection>
    </div>
  );
}

/**
 * Attribute Card Component
 * Displays a single attribute with its options
 */
function AttributeCard({
  attribute,
  attributeIndex,
  onRemove,
  onAddOption,
  onRemoveOption,
}) {
  const [newOptionValue, setNewOptionValue] = useState("");

  const handleAddOption = () => {
    if (!newOptionValue.trim()) return;
    onAddOption(attributeIndex, newOptionValue);
    setNewOptionValue("");
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 space-y-4">
      {/* Attribute Header */}
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold text-admin-text">{attribute.name}</h4>
          <p className="text-sm text-admin-textLight">
            {attribute.options?.length || 0} options
          </p>
        </div>
        <button
          type="button"
          onClick={() => onRemove(attribute.id)}
          className="text-red-600 hover:text-red-800 text-sm"
        >
          Remove Attribute
        </button>
      </div>

      {/* Add Option */}
      <div className="flex gap-2">
        <Input
          placeholder={`Add option (e.g., ${
            attribute.name === "Tabs frequency"
              ? "1 Tab, 2 Tabs"
              : "Option value"
          })`}
          value={newOptionValue}
          onChange={(e) => setNewOptionValue(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAddOption();
            }
          }}
        />
        <Button
          size="sm"
          onClick={handleAddOption}
          disabled={!newOptionValue.trim()}
        >
          Add Option
        </Button>
      </div>

      {/* Options List */}
      {attribute.options && attribute.options.length > 0 && (
        <div className="space-y-2">
          {attribute.options.map((option, optionIndex) => (
            <div
              key={optionIndex}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex-1">
                <span className="text-sm font-medium text-admin-text">
                  {option.value}
                </span>
                {option.variants && option.variants.length > 0 && (
                  <span className="ml-2 text-xs text-admin-textLight">
                    ({option.variants.length} variants)
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onRemoveOption(attributeIndex, optionIndex)}
                className="text-red-600 hover:text-red-800 text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
