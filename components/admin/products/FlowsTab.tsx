"use client";

import { UseFormReturn } from "react-hook-form";
import { Textarea } from "@/components/shared/FormInput";

interface FlowsTabProps {
  form: UseFormReturn<any>;
}

export function FlowsTab({ form }: FlowsTabProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          Flows & Popups (Placeholder)
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Configure questionnaires, cross-sells, and upsells for this product
        </p>
      </div>

      <div className="border border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          ⚠️ This feature is a placeholder. In production, this would integrate
          with your questionnaire and popup management system.
        </p>
      </div>

      <div className="space-y-4">
        <Textarea
          label="Questionnaire Configuration (JSON)"
          placeholder='{"questions": [{"id": "q1", "text": "Do you have erectile dysfunction?", "type": "yes_no"}]}'
          rows={6}
          helperText="Placeholder for ED/WL questionnaire flow configuration"
        />

        <Textarea
          label="Cross-Sell Products (JSON)"
          placeholder='{"products": ["product-id-1", "product-id-2"]}'
          rows={4}
          helperText="Placeholder for related product suggestions"
        />

        <Textarea
          label="Upsell Offers (JSON)"
          placeholder='{"offers": [{"productId": "xyz", "discountPercent": 10, "message": "Upgrade to premium for 10% off"}]}'
          rows={4}
          helperText="Placeholder for upsell popups and offers"
        />

        <Textarea
          label="Custom Popup Configuration (JSON)"
          placeholder='{"type": "exit_intent", "message": "Wait! Get 15% off your first order", "coupon": "FIRST15"}'
          rows={4}
          helperText="Placeholder for custom popup triggers and content"
        />
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
          Integration Notes
        </h4>
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>
            Questionnaires will be triggered before add-to-cart for prescription
            products
          </li>
          <li>Cross-sells display on product pages and in cart</li>
          <li>Upsells trigger at checkout or as exit-intent popups</li>
          <li>All flows support A/B testing and analytics tracking</li>
        </ul>
      </div>
    </div>
  );
}
