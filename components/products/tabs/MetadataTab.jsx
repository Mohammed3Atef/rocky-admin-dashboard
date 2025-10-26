"use client";

import { useState } from "react";
import { Button, Input } from "@/components/ui";
import { FormSection, FormField } from "../ProductFormTabs";

/**
 * Metadata Tab - FAQs and Custom Fields
 */
export function MetadataTab({ formData, onChange, errors }) {
  const metadata = formData.metadata || [];

  // Parse FAQs from metadata
  const faqsMetadata = metadata.find((m) => m.key === "faqs");
  const faqs = faqsMetadata ? JSON.parse(faqsMetadata.value || "[]") : [];

  // Parse why_section from metadata
  const whySectionMetadata = metadata.find((m) => m.key === "why_section");
  const whySection = whySectionMetadata
    ? JSON.parse(whySectionMetadata.value || "{}")
    : { title: "", points: [] };

  const [newFaq, setNewFaq] = useState({ question: "", answer: "" });
  const [newWhyPoint, setNewWhyPoint] = useState("");

  const handleAddFaq = () => {
    if (!newFaq.question.trim() || !newFaq.answer.trim()) return;

    const updatedFaqs = [...faqs, newFaq];
    updateMetadataField("faqs", JSON.stringify(updatedFaqs));
    setNewFaq({ question: "", answer: "" });
  };

  const handleRemoveFaq = (index) => {
    const updatedFaqs = faqs.filter((_, i) => i !== index);
    updateMetadataField("faqs", JSON.stringify(updatedFaqs));
  };

  const handleAddWhyPoint = () => {
    if (!newWhyPoint.trim()) return;

    const updatedWhySection = {
      ...whySection,
      points: [...(whySection.points || []), newWhyPoint],
    };
    updateMetadataField("why_section", JSON.stringify(updatedWhySection));
    setNewWhyPoint("");
  };

  const handleRemoveWhyPoint = (index) => {
    const updatedWhySection = {
      ...whySection,
      points: whySection.points.filter((_, i) => i !== index),
    };
    updateMetadataField("why_section", JSON.stringify(updatedWhySection));
  };

  const updateMetadataField = (key, value) => {
    const existingIndex = metadata.findIndex((m) => m.key === key);

    let updatedMetadata;
    if (existingIndex >= 0) {
      // Update existing
      updatedMetadata = metadata.map((m, i) =>
        i === existingIndex ? { ...m, value } : m
      );
    } else {
      // Add new
      updatedMetadata = [
        ...metadata,
        {
          id: `temp_${Date.now()}`,
          productId: formData.id || "temp",
          key,
          value,
        },
      ];
    }

    onChange("metadata", updatedMetadata);
  };

  return (
    <div className="space-y-6">
      {/* FAQs Section */}
      <FormSection
        title="Frequently Asked Questions (FAQs)"
        description="Add common questions and answers about this product"
      >
        {/* Existing FAQs */}
        {faqs.length > 0 && (
          <div className="space-y-3 mb-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 space-y-2"
              >
                <div className="flex justify-between items-start">
                  <h4 className="font-medium text-admin-text">
                    Q: {faq.question}
                  </h4>
                  <button
                    type="button"
                    onClick={() => handleRemoveFaq(index)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Remove
                  </button>
                </div>
                <p className="text-sm text-admin-textLight">A: {faq.answer}</p>
              </div>
            ))}
          </div>
        )}

        {/* Add New FAQ */}
        <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-admin-text">Add New FAQ</h4>
          <Input
            placeholder="Question (e.g., How does Sildenafil work?)"
            value={newFaq.question}
            onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
          />
          <textarea
            placeholder="Answer..."
            value={newFaq.answer}
            onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-admin-highlight focus:border-admin-highlight"
          />
          <Button
            onClick={handleAddFaq}
            disabled={!newFaq.question.trim() || !newFaq.answer.trim()}
          >
            Add FAQ
          </Button>
        </div>
      </FormSection>

      {/* Why Choose Section */}
      <FormSection
        title="Why Choose This Product?"
        description="Highlight key benefits and selling points"
      >
        <FormField label="Section Title">
          <Input
            placeholder="e.g., Why Choose Our Sildenafil?"
            value={whySection.title || ""}
            onChange={(e) =>
              updateMetadataField(
                "why_section",
                JSON.stringify({ ...whySection, title: e.target.value })
              )
            }
          />
        </FormField>

        {/* Existing Points */}
        {whySection.points && whySection.points.length > 0 && (
          <div className="space-y-2 mb-4">
            {whySection.points.map((point, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"
              >
                <span className="text-sm text-admin-text">✓ {point}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveWhyPoint(index)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add New Point */}
        <div className="flex gap-2">
          <Input
            placeholder="Add a benefit point..."
            value={newWhyPoint}
            onChange={(e) => setNewWhyPoint(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddWhyPoint();
              }
            }}
          />
          <Button onClick={handleAddWhyPoint} disabled={!newWhyPoint.trim()}>
            Add Point
          </Button>
        </div>
      </FormSection>
    </div>
  );
}
