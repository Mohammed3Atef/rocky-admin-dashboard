# UI Component Library

Complete guide to the reusable UI components in Rocky Admin Dashboard.

## Overview

The UI component library provides a consistent set of reusable components styled with TailwindCSS and the WordPress-inspired color palette.

**All components are:**

- Fully typed with JSDoc comments
- Accessible and keyboard-friendly
- Responsive and mobile-optimized
- Customizable with className prop
- Following consistent design patterns

## Installation

All components are already available. Import them from `@/components/ui`:

```javascript
import { Button, Input, Card, Table, Modal } from "@/components/ui";
```

## Components

### Button

Reusable button component with multiple variants and sizes.

**Variants:** `primary`, `secondary`, `danger`, `success`, `outline`, `ghost`, `link`

**Sizes:** `xs`, `sm`, `md`, `lg`, `xl`

**Props:**

- `variant` - Button style variant
- `size` - Button size
- `disabled` - Disabled state
- `loading` - Show loading spinner
- `fullWidth` - Full width button
- `leftIcon` - Icon on the left
- `rightIcon` - Icon on the right

**Examples:**

```javascript
import { Button } from "@/components/ui";

// Primary button
<Button variant="primary">Save Changes</Button>

// Button with icon
<Button
  variant="primary"
  leftIcon={<PlusIcon />}
>
  Add Product
</Button>

// Loading state
<Button loading>Saving...</Button>

// Icon button
import { IconButton } from "@/components/ui";
<IconButton variant="ghost">
  <TrashIcon />
</IconButton>
```

---

### Input

Form input components with label, validation, and helper text.

**Components:** `Input`, `Textarea`, `Select`

**Props:**

- `label` - Input label
- `error` - Error message
- `helperText` - Helper text
- `required` - Show required indicator
- `disabled` - Disabled state
- `leftIcon` - Icon on the left
- `rightIcon` - Icon on the right

**Examples:**

```javascript
import { Input, Textarea, Select } from "@/components/ui";

// Basic input
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  required
/>

// Input with error
<Input
  label="Username"
  error="Username is already taken"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>

// Input with icon
<Input
  label="Search"
  leftIcon={<SearchIcon />}
  placeholder="Search products..."
/>

// Textarea
<Textarea
  label="Description"
  rows={5}
  helperText="Write a detailed description"
/>

// Select
<Select
  label="Category"
  options={[
    { value: "electronics", label: "Electronics" },
    { value: "clothing", label: "Clothing" },
  ]}
  placeholder="Select a category"
/>
```

---

### Modal

Animated modal dialog with customizable size and behavior.

**Sizes:** `sm`, `md`, `lg`, `xl`, `full`

**Props:**

- `isOpen` - Modal open state
- `onClose` - Close handler
- `title` - Modal title
- `size` - Modal size
- `showCloseButton` - Show close button (default: true)
- `closeOnOverlayClick` - Close on overlay click (default: true)
- `closeOnEsc` - Close on Escape key (default: true)
- `footer` - Footer content

**Examples:**

```javascript
import { Modal, ConfirmDialog } from "@/components/ui";

// Basic modal
const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Add New Product"
  footer={
    <>
      <Button variant="secondary" onClick={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button variant="primary" onClick={handleSave}>
        Save
      </Button>
    </>
  }
>
  <p>Modal content goes here...</p>
</Modal>

// Confirm dialog
<ConfirmDialog
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  onConfirm={handleDelete}
  title="Delete Product"
  message="Are you sure you want to delete this product? This action cannot be undone."
  confirmText="Delete"
  cancelText="Cancel"
  variant="danger"
/>
```

---

### Card

Container component for content with optional header and footer.

**Components:** `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `StatCard`

**Examples:**

```javascript
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  StatCard
} from "@/components/ui";

// Basic card
<Card>
  <h3>Card Content</h3>
  <p>Some text here...</p>
</Card>

// Structured card
<Card>
  <CardHeader>
    <CardTitle>Product Details</CardTitle>
    <CardDescription>
      View and edit product information
    </CardDescription>
  </CardHeader>

  <CardContent>
    {/* Content here */}
  </CardContent>

  <CardFooter>
    <Button variant="secondary">Cancel</Button>
    <Button variant="primary">Save</Button>
  </CardFooter>
</Card>

// Stat card
<StatCard
  label="Total Revenue"
  value="$12,345"
  icon={<DollarIcon />}
  change="+12%"
  changeType="positive"
/>
```

---

### Table

Data table with sorting and responsive design.

**Props:**

- `columns` - Column definitions
- `data` - Table data
- `sortable` - Enable sorting (default: true)
- `onRowClick` - Row click handler
- `emptyState` - Custom empty state

**Column Definition:**

```javascript
{
  key: "name",           // Data key
  header: "Product Name", // Column header
  sortable: true,         // Enable sorting (optional)
  render: (value, row) => { // Custom render (optional)
    return <span>{value}</span>;
  }
}
```

**Examples:**

```javascript
import { Table } from "@/components/ui";

const columns = [
  { key: "id", header: "ID" },
  { key: "name", header: "Name" },
  {
    key: "price",
    header: "Price",
    render: (value) => `$${value.toFixed(2)}`,
  },
  {
    key: "status",
    header: "Status",
    render: (value) => (
      <span className={value === "active" ? "text-green-600" : "text-gray-600"}>
        {value}
      </span>
    ),
  },
];

const data = [
  { id: 1, name: "Product 1", price: 29.99, status: "active" },
  { id: 2, name: "Product 2", price: 49.99, status: "inactive" },
];

<Table
  columns={columns}
  data={data}
  onRowClick={(row) => console.log("Clicked:", row)}
/>;

// Manual table building
import {
  SimpleTable,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
} from "@/components/ui";

<SimpleTable>
  <TableHead>
    <TableRow>
      <TableHeader>Name</TableHeader>
      <TableHeader>Email</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    {users.map((user) => (
      <TableRow key={user.id}>
        <TableCell>{user.name}</TableCell>
        <TableCell>{user.email}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</SimpleTable>;
```

---

### Empty States

Components for displaying empty, loading, error, and no results states.

**Components:** `EmptyState`, `LoadingState`, `ErrorState`, `NoResultsState`

**Examples:**

```javascript
import {
  EmptyState,
  LoadingState,
  ErrorState,
  NoResultsState
} from "@/components/ui";

// Empty state
<EmptyState
  title="No products found"
  description="Get started by adding your first product."
  action={
    <Button onClick={() => navigate("/products/add")}>
      Add Product
    </Button>
  }
/>

// Loading state
<LoadingState message="Loading products..." />

// Error state
<ErrorState
  title="Failed to load products"
  description="An error occurred while fetching products."
  onRetry={handleRetry}
/>

// No results (search/filter)
<NoResultsState
  query={searchQuery}
  onClear={() => setSearchQuery("")}
/>
```

## Styling

### Customization

All components accept a `className` prop for custom styling:

```javascript
<Button className="mt-4 shadow-lg">Custom Styled Button</Button>
```

### Color System

Components use the admin color palette:

```javascript
// Tailwind classes
bg - admin - bg;
bg - admin - sidebar;
bg - admin - highlight;
text - admin - text;
text - admin - textLight;
border - admin - border;
```

### Responsive Design

All components are responsive by default. Use Tailwind responsive prefixes:

```javascript
<Card className="p-4 sm:p-6 lg:p-8">{/* Responsive padding */}</Card>
```

## Accessibility

All components follow accessibility best practices:

- **Keyboard navigation**: All interactive elements are keyboard accessible
- **ARIA attributes**: Proper ARIA labels and roles
- **Focus management**: Visible focus indicators
- **Screen reader support**: Semantic HTML and descriptive labels

**Examples:**

```javascript
// Button with aria-label
<IconButton aria-label="Delete product">
  <TrashIcon />
</IconButton>

// Input with proper labels
<Input
  id="email-input"
  label="Email Address"
  type="email"
  required
  aria-required="true"
/>
```

## Best Practices

### Form Validation

```javascript
import { Input, Button } from "@/components/ui";

const [errors, setErrors] = useState({});

<form onSubmit={handleSubmit}>
  <Input
    label="Email"
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    error={errors.email}
    required
  />

  <Button type="submit" loading={isSubmitting}>
    Submit
  </Button>
</form>;
```

### Conditional Rendering

```javascript
import { LoadingState, ErrorState, EmptyState, Table } from "@/components/ui";

{
  isLoading && <LoadingState />;
}
{
  error && <ErrorState onRetry={refetch} />;
}
{
  !isLoading && !error && data.length === 0 && <EmptyState />;
}
{
  !isLoading && !error && data.length > 0 && (
    <Table columns={columns} data={data} />
  );
}
```

### Modal Patterns

```javascript
import { Modal, Button, Input } from "@/components/ui";

const [isOpen, setIsOpen] = useState(false);
const [formData, setFormData] = useState({});

<>
  <Button onClick={() => setIsOpen(true)}>Open Modal</Button>

  <Modal
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
    title="Edit Product"
    footer={
      <>
        <Button variant="secondary" onClick={() => setIsOpen(false)}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save
        </Button>
      </>
    }
  >
    <Input
      label="Product Name"
      value={formData.name}
      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
    />
  </Modal>
</>;
```

## Examples Library

See `components/ui/examples/` for complete examples of each component (coming in STEP 7).

## Extending Components

### Creating Custom Variants

```javascript
import { Button } from "@/components/ui";

// Custom button component
function ActionButton({ children, ...props }) {
  return (
    <Button
      variant="primary"
      size="lg"
      className="shadow-lg hover:shadow-xl"
      {...props}
    >
      {children}
    </Button>
  );
}
```

### Composing Components

```javascript
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Table,
} from "@/components/ui";

function ProductsCard({ products }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Products</CardTitle>
      </CardHeader>
      <CardContent noPadding>
        <Table columns={productColumns} data={products} />
      </CardContent>
    </Card>
  );
}
```

## Troubleshooting

### Styles not applying

- Ensure TailwindCSS is configured correctly
- Check that `components/**/*.{js,jsx}` is in tailwind.config.js content array
- Verify clsx is installed: `npm install clsx`

### Modal not closing

- Check that `isOpen` state is being updated
- Verify `onClose` callback is called
- Ensure parent component re-renders

### Table not sorting

- Verify `sortable` prop is true (default)
- Check that column definitions have valid `key` property
- Ensure data array is not empty

## Dependencies

- `clsx` - For conditional classnames
- `framer-motion` - For animations (Modal, Sidebar)
- `tailwindcss` - For styling

Install if missing:

```bash
npm install clsx framer-motion
```

## Future Enhancements

- [ ] DatePicker component
- [ ] Checkbox and Radio components
- [ ] Badge and Tag components
- [ ] Tooltip component
- [ ] Dropdown menu component
- [ ] Pagination component
- [ ] File upload component
- [ ] Rich text editor integration
- [ ] Color picker component
- [ ] Switch/Toggle component
