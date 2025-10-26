# UI Components Quick Start

Quick reference guide for using Rocky Admin UI components.

## Installation

All components are ready to use. Import from `@/components/ui`:

```javascript
import { Button, Input, Card, Table, Modal } from "@/components/ui";
```

## Quick Examples

### Button

```javascript
// Basic buttons
<Button variant="primary">Save</Button>
<Button variant="danger">Delete</Button>
<Button loading>Saving...</Button>

// With icons
import { IconButton } from "@/components/ui";
<IconButton>
  <TrashIcon />
</IconButton>
```

### Input

```javascript
<Input
  label="Email"
  type="email"
  placeholder="Enter email"
  error={errors.email}
  required
/>

<Textarea label="Description" rows={4} />

<Select
  label="Category"
  options={[
    { value: "1", label: "Option 1" },
    { value: "2", label: "Option 2" },
  ]}
/>
```

### Modal

```javascript
const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="My Modal"
  footer={
    <>
      <Button variant="secondary" onClick={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button variant="primary">Save</Button>
    </>
  }
>
  Content here
</Modal>;
```

### Card

```javascript
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>

// Stat card
<StatCard
  label="Revenue"
  value="$12,345"
  change="+12%"
  changeType="positive"
/>
```

### Table

```javascript
const columns = [
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
  {
    key: "status",
    header: "Status",
    render: (value) => <Badge>{value}</Badge>,
  },
];

<Table columns={columns} data={users} onRowClick={(row) => console.log(row)} />;
```

### Empty States

```javascript
<EmptyState
  title="No data"
  description="Get started by adding an item"
  action={<Button>Add Item</Button>}
/>

<LoadingState message="Loading..." />

<ErrorState
  title="Error"
  description="Failed to load"
  onRetry={refetch}
/>
```

## Common Patterns

### Form with Validation

```javascript
import { Input, Button } from "@/components/ui";

const [formData, setFormData] = useState({});
const [errors, setErrors] = useState({});

<form onSubmit={handleSubmit}>
  <Input
    label="Name"
    value={formData.name}
    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
    error={errors.name}
    required
  />

  <Button type="submit" loading={isSubmitting}>
    Submit
  </Button>
</form>;
```

### Confirm Before Delete

```javascript
import { ConfirmDialog } from "@/components/ui";

const [showConfirm, setShowConfirm] = useState(false);

<Button variant="danger" onClick={() => setShowConfirm(true)}>
  Delete
</Button>

<ConfirmDialog
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  onConfirm={handleDelete}
  title="Delete Item"
  message="Are you sure?"
  variant="danger"
/>
```

### Loading & Error States

```javascript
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
    <Table columns={cols} data={data} />
  );
}
```

## Live Demo

Visit `/dashboard/ui-showcase` to see all components in action.

## Full Documentation

See `docs/UI_COMPONENTS.md` for complete documentation.

## Component Props Quick Reference

### Button

- `variant`: primary, secondary, danger, success, outline, ghost, link
- `size`: xs, sm, md, lg, xl
- `disabled`, `loading`, `fullWidth`
- `leftIcon`, `rightIcon`

### Input

- `label`, `error`, `helperText`
- `required`, `disabled`
- `leftIcon`, `rightIcon`

### Modal

- `isOpen`, `onClose`, `title`, `footer`
- `size`: sm, md, lg, xl, full
- `showCloseButton`, `closeOnOverlayClick`, `closeOnEsc`

### Card

- `noPadding` (removes default padding)
- Use with CardHeader, CardTitle, CardContent, CardFooter

### Table

- `columns` (array of column definitions)
- `data` (array of objects)
- `sortable`, `onRowClick`, `emptyState`

## Need Help?

- Check the UI Showcase: `/dashboard/ui-showcase`
- Read full docs: `docs/UI_COMPONENTS.md`
- See component source: `components/ui/`
