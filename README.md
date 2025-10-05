# Rocky Admin Dashboard

A full-featured WordPress-style admin dashboard for e-commerce platform built with Next.js 14, TypeScript, Tailwind CSS, React Hook Form, and Zod.

## Features

- 🎨 **WordPress-like UI**: Familiar admin interface with collapsible sidebar, top header, and responsive design
- 🛍️ **Complete Product Management**: Support for SIMPLE, VARIABLE, SUBSCRIPTION, and VARIABLE_SUBSCRIPTION products
- 💰 **Multi-Currency**: CAD/USD support with per-currency pricing
- 📦 **Variants & Subscriptions**: Complex product variants with subscription options (monthly/quarterly)
- 🖼️ **Media Management**: Image upload with S3-compatible URL simulation
- 📊 **Categories & Metadata**: Flexible categorization and custom metadata
- ✅ **Form Validation**: Robust validation with Zod schemas
- 💾 **LocalStorage Persistence**: Client-side data storage (no backend required)
- 🌓 **Dark Mode**: Theme toggle with next-themes
- 📤 **Export/Import**: JSON export for WooCommerce migration with id_mapping
- 🎯 **Performance**: Lighthouse score >=90 target

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form
- **Validation**: Zod
- **Icons**: Heroicons
- **Notifications**: React Hot Toast
- **Code Highlighting**: React Syntax Highlighter
- **Theme**: next-themes

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

The app will redirect to `/admin/dashboard` automatically.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
rocky-admin-dashboard/
├── app/
│   ├── admin/
│   │   ├── layout.tsx          # Admin layout (sidebar + header)
│   │   ├── dashboard/          # Dashboard page
│   │   ├── products/           # Product list, add, edit
│   │   ├── categories/         # Categories management
│   │   ├── media/              # Media library
│   │   └── settings/           # Settings page
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Home (redirects to admin)
│   └── globals.css             # Global styles
├── components/
│   ├── admin/
│   │   └── products/           # Product-specific components
│   │       ├── ProductForm.tsx
│   │       ├── GeneralTab.tsx
│   │       ├── DataTab.tsx
│   │       └── ...
│   └── shared/                 # Reusable components
│       ├── Sidebar.tsx
│       ├── Header.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       └── ...
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── schemas.ts              # Zod validation schemas
│   ├── storage.ts              # LocalStorage helpers
│   ├── generateId.ts           # ID/slug generation
│   └── utils.ts                # Utility functions
└── hooks/
    ├── useLocalStorage.ts      # LocalStorage hook
    └── useProductForm.ts       # Product form hook
```

## Key Features

### Product Types

- **SIMPLE**: Basic product with single price
- **VARIABLE**: Product with variations (size, color, etc.)
- **SUBSCRIPTION**: Recurring subscription product
- **VARIABLE_SUBSCRIPTION**: Variable product with subscription options

### Subscription Support

Products can have subscription variants with:

- Period: MONTH, YEAR
- Interval: 1, 3, 6, 12
- Sign-up fee
- Trial period (optional)

### Multi-Currency

All prices support CAD and USD currencies. Currency selector in forms affects displayed prices.

### Data Export

Export products as JSON with:

- Complete product data matching Prisma schema
- Pagination metadata
- ID mapping table for WooCommerce migration
- Normalized attributes and variants

### WordPress-like UX

- Collapsible sidebar navigation
- Top header with search and user dropdown
- Tabbed product forms
- Toast notifications for actions
- Responsive mobile design
- Dark mode support

## Data Model

Products follow this structure:

- **Product**: Core product data (name, slug, type, pricing, etc.)
- **Images**: Multiple images with S3-compatible URLs
- **Attributes**: Product attributes with options and variants
- **Variants**: Individual SKUs with pricing and subscription details
- **Categories**: Product categorization
- **Metadata**: Custom key-value pairs

## LocalStorage Keys

- `rocky_products`: Array of all products
- `rocky_categories`: Array of categories
- `rocky_settings`: Global settings (currency, theme, etc.)

## Development Notes

- All forms use React Hook Form with Zod validation
- IDs are generated using UUID v4
- Slugs are auto-generated from names (slugify)
- Images simulate S3 URLs (can be replaced with real upload)
- No real backend - ready for NestJS integration later

## Future Enhancements

- Real backend integration (NestJS API)
- Stripe payment integration
- Customer management
- Order processing
- Analytics dashboard
- Email templates
- Multi-site support
- Role-based access control (RBAC)

## License

Private - Part of Rocky E-commerce Platform

## Support

For questions or issues, contact the development team.
