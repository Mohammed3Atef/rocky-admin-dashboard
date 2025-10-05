"use client";

import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/FormInput";
import { Metadata } from "@/lib/types";
import { generateId } from "@/lib/generateId";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

interface MetadataTabProps {
  form: UseFormReturn<any>;
}

export function MetadataTab({ form }: MetadataTabProps) {
  const { watch, setValue } = form;
  const metadata: Metadata[] = watch("metadata") || [];

  const addMetadata = () => {
    const newMeta: Metadata = {
      id: generateId(),
      key: "",
      value: "",
    };
    setValue("metadata", [...metadata, newMeta]);
  };

  const removeMetadata = (index: number) => {
    const updated = metadata.filter((_, i) => i !== index);
    setValue("metadata", updated);
  };

  const updateMetadata = (
    index: number,
    field: keyof Metadata,
    value: string
  ) => {
    const updated = [...metadata];
    updated[index] = { ...updated[index], [field]: value };
    setValue("metadata", updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Custom Metadata
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Add custom key-value pairs for additional product data
          </p>
        </div>
        <Button onClick={addMetadata} size="sm" className="gap-2">
          <PlusIcon className="h-4 w-4" />
          Add Metadata
        </Button>
      </div>

      {metadata.length === 0 ? (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-12 text-center">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white">
            No custom metadata
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Add custom fields for additional product information
          </p>
          <Button onClick={addMetadata} className="mt-4" size="sm">
            <PlusIcon className="h-4 w-4 mr-2" />
            Add Metadata
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {metadata.map((meta, index) => (
            <div
              key={meta.id || index}
              className="flex items-start gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input
                  placeholder="Key (e.g., custom_field_name)"
                  value={meta.key}
                  onChange={(e) => updateMetadata(index, "key", e.target.value)}
                />
                <Input
                  placeholder="Value"
                  value={meta.value}
                  onChange={(e) =>
                    updateMetadata(index, "value", e.target.value)
                  }
                />
              </div>
              <button
                type="button"
                onClick={() => removeMetadata(index)}
                className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 mt-2"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="text-sm text-gray-500 dark:text-gray-400">
        <p>
          💡 Tip: Use metadata for custom fields like product specifications,
          external IDs, or integration data.
        </p>
      </div>
    </div>
  );
}
