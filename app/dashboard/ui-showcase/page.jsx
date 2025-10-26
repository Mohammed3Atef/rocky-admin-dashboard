"use client";

export const dynamic = "force-dynamic";

/**
 * UI Showcase Page
 * Demonstrates all UI components from the library
 */

import { useState } from "react";
import { MainWrapper } from "../../../components/layout/MainWrapper";
import {
  Button,
  IconButton,
  Input,
  Textarea,
  Select,
  Modal,
  ConfirmDialog,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  StatCard,
  Table,
  EmptyState,
  LoadingState,
  ErrorState,
  NoResultsState,
} from "../../../components/ui";

export default function UIShowcasePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [selectValue, setSelectValue] = useState("");

  // Sample table data
  const tableColumns = [
    { key: "id", header: "ID" },
    { key: "name", header: "Name" },
    {
      key: "status",
      header: "Status",
      render: (value) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            value === "active"
              ? "bg-green-100 text-green-600"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {value}
        </span>
      ),
    },
  ];

  const tableData = [
    { id: 1, name: "Product 1", status: "active" },
    { id: 2, name: "Product 2", status: "inactive" },
    { id: 3, name: "Product 3", status: "active" },
  ];

  return (
    <MainWrapper title="UI Components Showcase">
      <div className="space-y-8">
        {/* Buttons Section */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Various button styles and sizes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Variants */}
              <div>
                <h4 className="text-sm font-medium text-admin-text mb-3">
                  Variants
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="danger">Danger</Button>
                  <Button variant="success">Success</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h4 className="text-sm font-medium text-admin-text mb-3">
                  Sizes
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="xs">Extra Small</Button>
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                  <Button size="xl">Extra Large</Button>
                </div>
              </div>

              {/* States */}
              <div>
                <h4 className="text-sm font-medium text-admin-text mb-3">
                  States
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Button disabled>Disabled</Button>
                  <Button loading>Loading</Button>
                  <IconButton>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </IconButton>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Inputs Section */}
        <Card>
          <CardHeader>
            <CardTitle>Form Inputs</CardTitle>
            <CardDescription>
              Text inputs, textareas, and selects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-w-md">
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                helperText="We'll never share your email"
              />

              <Input
                label="Password"
                type="password"
                placeholder="Enter password"
                required
              />

              <Input
                label="Error Example"
                error="This field is required"
                placeholder="Error state"
              />

              <Textarea
                label="Description"
                placeholder="Enter description"
                rows={3}
              />

              <Select
                label="Category"
                value={selectValue}
                onChange={(e) => setSelectValue(e.target.value)}
                options={[
                  { value: "electronics", label: "Electronics" },
                  { value: "clothing", label: "Clothing" },
                  { value: "food", label: "Food" },
                ]}
                placeholder="Select a category"
              />
            </div>
          </CardContent>
        </Card>

        {/* Modals Section */}
        <Card>
          <CardHeader>
            <CardTitle>Modals</CardTitle>
            <CardDescription>
              Dialog windows with different sizes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
              <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                Open Confirm Dialog
              </Button>
            </div>

            {/* Basic Modal */}
            <Modal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              title="Example Modal"
              footer={
                <>
                  <Button
                    variant="secondary"
                    onClick={() => setModalOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={() => setModalOpen(false)}>
                    Save
                  </Button>
                </>
              }
            >
              <p className="text-admin-text">
                This is an example modal dialog. It can contain any content you
                want.
              </p>
            </Modal>

            {/* Confirm Dialog */}
            <ConfirmDialog
              isOpen={confirmOpen}
              onClose={() => setConfirmOpen(false)}
              onConfirm={() => {
                console.log("Confirmed!");
                setConfirmOpen(false);
              }}
              title="Confirm Action"
              message="Are you sure you want to proceed with this action?"
              variant="danger"
            />
          </CardContent>
        </Card>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            label="Total Products"
            value="1,234"
            change="+12%"
            changeType="positive"
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
            }
          />
          <StatCard
            label="Total Revenue"
            value="$45,231"
            change="+8%"
            changeType="positive"
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
          <StatCard
            label="Active Users"
            value="892"
            change="-2%"
            changeType="negative"
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            }
          />
        </div>

        {/* Table Section */}
        <Card>
          <CardHeader>
            <CardTitle>Data Table</CardTitle>
            <CardDescription>
              Sortable table with custom rendering
            </CardDescription>
          </CardHeader>
          <CardContent noPadding>
            <Table
              columns={tableColumns}
              data={tableData}
              onRowClick={(row) => console.log("Clicked:", row)}
            />
          </CardContent>
        </Card>

        {/* Empty States Section */}
        <Card>
          <CardHeader>
            <CardTitle>Empty States</CardTitle>
            <CardDescription>
              Various empty, loading, and error states
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border rounded-lg">
                <EmptyState
                  title="No Data"
                  description="There's nothing to show here yet."
                  action={<Button size="sm">Add Item</Button>}
                />
              </div>

              <div className="border rounded-lg">
                <LoadingState message="Loading data..." />
              </div>

              <div className="border rounded-lg">
                <ErrorState
                  title="Error"
                  description="Something went wrong."
                  onRetry={() => console.log("Retry clicked")}
                />
              </div>

              <div className="border rounded-lg">
                <NoResultsState
                  query="test search"
                  onClear={() => console.log("Clear clicked")}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Documentation Link */}
        <Card>
          <CardContent>
            <p className="text-admin-textLight text-sm">
              <strong>Documentation:</strong> See{" "}
              <code className="bg-gray-100 px-2 py-1 rounded">
                docs/UI_COMPONENTS.md
              </code>{" "}
              for complete component documentation and examples.
            </p>
          </CardContent>
        </Card>
      </div>
    </MainWrapper>
  );
}
