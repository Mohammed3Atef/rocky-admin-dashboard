# Rocky Admin Dashboard

Production-ready Next.js admin dashboard connected to the Rocky API.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: JavaScript + JSX
- **Styling**: TailwindCSS
- **State Management**: TanStack Query (React Query)
- **Drag & Drop**: @dnd-kit
- **Animations**: Framer Motion
- **HTTP Client**: Axios

## Project Structure

```
/app
  /dashboard            # Dashboard pages
    layout.jsx         # Dashboard shell
    page.jsx           # Dashboard home
    /products          # Products module (list, add, edit)
    /orders            # Orders module (list, detail)
    /posts             # Posts module (list, add, edit)
    /categories        # Categories management
    /settings          # Settings & profile
/components
  /ui                  # Reusable UI components
  /layout              # Layout components (Sidebar, Topbar)
/hooks
  /api                 # React Query API hooks
  queryKeys.js         # Query key factory
  usePagination.js     # Pagination hook
  useFilters.js        # Filters hook
  useDebounce.js       # Debounce hook
/lib                   # Utilities and API client
/providers             # Context providers
/types                 # Generated API types
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Access to Rocky API

### Installation

1. **Install dependencies**:

```bash
npm install
```

2. **Environment Variables (Optional)**:

   The app uses default API URLs, but you can override them by creating `.env.local`:

```env
# IMPORTANT: Do NOT include /api at the end of NEXT_PUBLIC_API_BASE
NEXT_PUBLIC_API_BASE=https://rocky-be-production.up.railway.app
NEXT_PUBLIC_API_DOCS_URL=https://rocky-be-production.up.railway.app/api/docs
```

> **Note**: If you don't create `.env.local`, the app will use the default configuration from `lib/config.js`

3. **Run the development server**:

```bash
npm run dev
```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run gen:api` - Regenerate API types from OpenAPI spec (will be set up in STEP 2)

## Development Workflow

### Generating API Types

After the API client is set up in STEP 2, run:

```bash
npm run gen:api
```

This will fetch the latest OpenAPI spec and generate:

- `/types/openapi.js` - Type definitions
- `/lib/apiClientGenerated.js` - API client

### Color Palette

The dashboard uses a WordPress-inspired color scheme:

- Background: `#F5F6F8`
- Sidebar: `#23282D`
- Highlight: `#2271B1`
- White cards with subtle shadows

Access via Tailwind classes:

- `bg-admin-bg`
- `bg-admin-sidebar`
- `bg-admin-highlight`
- `text-admin-text`

### Dashboard Widgets

The dashboard supports customizable widgets with drag-and-drop functionality:

- **Reorder**: Drag widgets to change their position
- **Show/Hide**: Toggle widget visibility via settings
- **Persistence**: Layout preferences saved to localStorage
- **Built-in Widgets**: Stats, Recent Orders, Quick Actions, Recent Products

To customize: Click the "Customize" button on the dashboard.

### Authentication

Complete authentication system with:

- **Login**: Email and password authentication
- **Registration**: New user account creation with validation
- **Forgot Password**: Password reset request flow
- **Protected Routes**: Automatic redirect for unauthenticated users
- **Token Management**: JWT tokens with automatic refresh
- **Error Handling**: Toast notifications for auth errors
- **Error Boundaries**: Graceful error recovery

Authentication pages:

- `/login` - Sign in page
- `/register` - Account creation
- `/forgot-password` - Password reset request

### Responsive Design & Performance

Production-ready features for optimal user experience:

**Loading States:**

- Skeleton loaders for all major components
- Global loading indicator
- Smooth transitions and animations

**Mobile Optimization:**

- Fully responsive design (mobile-first)
- Touch-friendly interfaces
- Collapsible sidebar for mobile
- Optimized layouts for all screen sizes

**Performance:**

- Debounce and throttle utilities
- Lazy loading with Intersection Observer
- Memoization for expensive operations
- Performance monitoring utilities

**Accessibility (a11y):**

- ARIA labels and roles throughout
- Keyboard navigation support
- Focus management and traps
- Screen reader announcements
- Skip to content links
- Color contrast compliance

**UX Enhancements:**

- Toast notifications system
- Error boundaries with recovery
- 404 page with navigation
- Loading states for all async operations
- Empty states with helpful actions

## Features (By Step)

- ✅ **STEP 1**: Project scaffold & dependencies
- ✅ **STEP 2**: OpenAPI types generation
- ✅ **STEP 3**: API wrapper & auth
- ✅ **STEP 4**: Layout components (Sidebar, Topbar)
- ✅ **STEP 5**: UI component library
- ✅ **STEP 6**: React Query hooks
- ✅ **STEP 7**: Module pages & forms
- ✅ **STEP 8**: Drag & drop widgets
- ✅ **STEP 9**: Auth flows & protection
- ✅ **STEP 10**: Responsive design & polish

## Contributing

This project follows a step-by-step implementation approach. Each step builds on the previous one.

## License

Private - All rights reserved
