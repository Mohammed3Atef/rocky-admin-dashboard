# Layout Components

Complete guide to the layout system in Rocky Admin Dashboard.

## Overview

The layout system provides a WordPress-inspired admin interface with:

- Collapsible sidebar navigation
- Top navigation bar with search and notifications
- Mobile-responsive design
- Theme switching (light/dark)
- Smooth animations

## Architecture

```
app/layout.jsx
  └─ ThemeProvider
      └─ AuthProvider
          └─ Dashboard Layout
              ├─ Sidebar (left, fixed/sticky)
              ├─ Topbar (top, sticky)
              └─ MainWrapper (content area)
```

## Components

### 1. Sidebar (`/components/layout/Sidebar.jsx`)

WordPress-style sidebar with icons and collapsible submenus.

**Features:**

- Icon-based navigation
- Active state highlighting
- Collapsible submenus with animation
- Mobile drawer on small screens
- Fixed/sticky positioning

**Props:**

```javascript
{
  isCollapsed: boolean,      // Collapse sidebar to icon-only
  isMobileOpen: boolean,      // Show mobile menu
  onMobileClose: function,    // Callback when closing mobile menu
}
```

**Usage:**

```javascript
import { Sidebar } from "@/components/layout/Sidebar";

<Sidebar
  isCollapsed={false}
  isMobileOpen={isMobileMenuOpen}
  onMobileClose={() => setIsMobileMenuOpen(false)}
/>;
```

**Navigation Items:**
Located in `Sidebar.jsx`:

```javascript
const navigationItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: Icons.Dashboard,
  },
  {
    label: "Products",
    href: "/dashboard/products",
    icon: Icons.Products,
    submenu: [
      { label: "All Products", href: "/dashboard/products" },
      { label: "Add New", href: "/dashboard/products/add" },
    ],
  },
  // ... more items
];
```

### 2. Topbar (`/components/layout/Topbar.jsx`)

Top navigation bar with search, notifications, and user menu.

**Features:**

- Search bar (placeholder - functional in STEP 7)
- Theme toggle (light/dark mode)
- Notifications dropdown
- User menu with profile link and logout
- Mobile menu button
- Sticky positioning

**Props:**

```javascript
{
  onMenuClick: function,      // Callback for mobile menu button
  showMenuButton: boolean,    // Show/hide mobile menu button
}
```

**Usage:**

```javascript
import { Topbar } from "@/components/layout/Topbar";

<Topbar onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />;
```

**User Menu Items:**

- Profile
- Settings
- Logout

### 3. MainWrapper (`/components/layout/MainWrapper.jsx`)

Content wrapper with consistent padding and optional header.

**Features:**

- Consistent padding
- Optional page title
- Optional action buttons
- Responsive layout

**Props:**

```javascript
{
  children: ReactNode,     // Page content
  title?: string,          // Optional page title
  actions?: ReactNode,     // Optional action buttons
}
```

**Usage:**

```javascript
import { MainWrapper } from "@/components/layout/MainWrapper";

export default function MyPage() {
  return (
    <MainWrapper title="Products" actions={<button>Add Product</button>}>
      <div>Page content here</div>
    </MainWrapper>
  );
}
```

### 4. ThemeProvider (`/providers/ThemeProvider.jsx`)

Theme management with light/dark mode.

**Features:**

- Theme state management
- localStorage persistence
- Toggle, set light, set dark functions
- Dark mode class on document root

**Usage:**

```javascript
import { useTheme } from "@/providers/ThemeProvider";

function ThemeToggle() {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button onClick={toggleTheme}>{isDark ? "Light" : "Dark"} Mode</button>
  );
}
```

## Layout in Dashboard

### Dashboard Layout (`/app/dashboard/layout.jsx`)

The dashboard layout wraps all dashboard pages with:

- Route protection (ProtectedRoute)
- Sidebar
- Topbar
- Content area

**Structure:**

```javascript
<ProtectedRoute>
  <div className="flex h-screen">
    <Sidebar />
    <div className="flex-1 flex flex-col">
      <Topbar />
      <main>{children}</main>
    </div>
  </div>
</ProtectedRoute>
```

## Responsive Behavior

### Desktop (lg and up)

- Sidebar: Sticky, visible, 256px wide
- Topbar: Full width
- Content: Scrollable

### Tablet (md to lg)

- Sidebar: Same as desktop
- Topbar: Full width with reduced padding
- Content: Scrollable

### Mobile (sm and below)

- Sidebar: Hidden by default, drawer on menu click
- Topbar: Compact with menu button
- Content: Full width, scrollable

## Customization

### Adding Navigation Items

Edit `components/layout/Sidebar.jsx`:

```javascript
const navigationItems = [
  // ... existing items
  {
    label: "My New Section",
    href: "/dashboard/new-section",
    icon: Icons.MyIcon,
    submenu: [
      { label: "Sub Item 1", href: "/dashboard/new-section/sub1" },
      { label: "Sub Item 2", href: "/dashboard/new-section/sub2" },
    ],
  },
];
```

### Adding Icons

Add new icon component in `Sidebar.jsx` or `Topbar.jsx`:

```javascript
const Icons = {
  // ... existing icons
  MyIcon: () => (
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
        d="..."
      />
    </svg>
  ),
};
```

### Customizing Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  admin: {
    bg: '#F5F6F8',          // Page background
    sidebar: '#23282D',      // Sidebar background
    sidebarHover: '#1D2327', // Sidebar hover state
    highlight: '#2271B1',    // Primary action color
    highlightHover: '#135E96', // Primary hover
    // ... more colors
  },
},
```

### Enabling Dark Mode

Dark mode is ready but needs theme-specific styles. Add dark variants to components:

```javascript
className = "bg-white dark:bg-gray-800 text-admin-text dark:text-white";
```

Update `tailwind.config.js`:

```javascript
module.exports = {
  darkMode: "class", // Enable dark mode with class strategy
  // ... rest of config
};
```

## Animation

All animations use Framer Motion:

### Sidebar Submenu

```javascript
<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
    >
      {/* Submenu items */}
    </motion.div>
  )}
</AnimatePresence>
```

### Dropdown Menus

```javascript
<motion.div
  initial={{ opacity: 0, y: -10 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -10 }}
>
  {/* Menu content */}
</motion.div>
```

## Best Practices

### Page Structure

Always wrap dashboard pages in `MainWrapper`:

```javascript
import { MainWrapper } from "@/components/layout/MainWrapper";

export default function MyPage() {
  return (
    <MainWrapper title="My Page">
      <div className="bg-white rounded-lg shadow p-6">{/* Page content */}</div>
    </MainWrapper>
  );
}
```

### Cards and Sections

Use consistent card styling:

```javascript
<div className="bg-white rounded-lg shadow p-6">
  <h2 className="text-lg font-semibold text-admin-text mb-4">Section Title</h2>
  {/* Section content */}
</div>
```

### Grid Layouts

Use responsive grids:

```javascript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Grid items */}
</div>
```

## Troubleshooting

### Sidebar not showing on mobile

- Check that `isMobileOpen` state is being set
- Verify `onMobileClose` callback is working
- Ensure z-index is correct

### Theme toggle not working

- Verify `ThemeProvider` wraps the app in `app/layout.jsx`
- Check localStorage for `theme` key
- Ensure `dark` class is being added to `<html>` element

### Navigation not highlighting active route

- Use Next.js `usePathname()` hook
- Check that `pathname` matches `item.href`
- Verify active state classes are correct

### Animations not smooth

- Check Framer Motion is installed
- Verify transition durations
- Ensure AnimatePresence wraps conditional renders

## Examples

### Full Page with All Features

```javascript
"use client";

import { MainWrapper } from "@/components/layout/MainWrapper";

export default function MyPage() {
  return (
    <MainWrapper
      title="My Custom Page"
      actions={
        <>
          <button className="px-4 py-2 border rounded-lg">
            Secondary Action
          </button>
          <button className="px-4 py-2 bg-admin-highlight text-white rounded-lg">
            Primary Action
          </button>
        </>
      }
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm text-admin-textLight mb-2">Stat Label</div>
          <div className="text-3xl font-bold text-admin-text">1,234</div>
        </div>
        {/* More stats */}
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-admin-text mb-4">
          Content Section
        </h2>
        {/* Content */}
      </div>
    </MainWrapper>
  );
}
```

## Future Enhancements

- [ ] Sidebar collapse toggle button
- [ ] Breadcrumbs navigation
- [ ] Full dark mode theming
- [ ] Customizable sidebar width
- [ ] Pinned/favorite menu items
- [ ] Recent pages history
- [ ] Keyboard shortcuts
- [ ] Notification center
- [ ] Real-time search
