# Quick Start Guide

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The app will automatically redirect to `/admin/dashboard`.

## First Steps

### Creating Your First Product

1. **Navigate to Products**

   - Click "Products" in the sidebar or the "Add Product" button on the dashboard

2. **Fill in General Information**

   - Product Name: e.g., "Sildenafil"
   - SKU: Will auto-generate if left empty
   - Type: Choose from Simple, Variable, Subscription, or Variable Subscription
   - Status: Published or Draft
   - Base Price: e.g., "48.00"

3. **Add Product Data (For Variable/Subscription Products)**

   - Go to the "Data" tab
   - Add attributes like "Tabs frequency"
   - Enter values separated by commas: "1 Tab, 2 Tabs, 3 tabs"
   - Click "Parse Options" to create options
   - For each option, click "Add Variant" to create subscription variants
   - Configure subscription interval (1=Monthly, 3=Quarterly, etc.)

4. **Add Images**

   - Go to the "Images" tab
   - Click "Add Image"
   - Paste S3-compatible image URLs
   - Example: `https://mycdn.myrocky.ca/wp-content/uploads/20240403134150/sildenafil_online_canada.webp`

5. **Assign Categories**

   - Go to the "Categories" tab
   - Click on available categories to add them
   - Or create a new category

6. **Save & Preview**
   - Click "Create Product" or "Update Product"
   - Click "Show Preview" to see the JSON output
   - Click "Export JSON" to download

## Sample Product Data

Here's a quick example to copy-paste:

**Product Name:** Sildenafil  
**SKU:** ED227G  
**Type:** Variable Subscription  
**Base Price:** 48  
**Description:** Sildenafil is the active ingredient in Viagra®. Choose your desired quantity and frequency.

**Attribute 1:**

- Name: Tabs frequency
- Values: 1 Tab, 2 Tabs, 3 tabs, 4 Tabs, 6 Tabs, 8 Tabs, 10 Tabs, 12 Tabs

**Attribute 2:**

- Name: Subscription Type
- Values: Monthly Supply, Quarterly Supply

Then create variants for each combination with appropriate subscription intervals.

## Features to Explore

### Dashboard

- View product statistics
- Quick actions for adding products
- Recent products list

### Products

- Filter by type, status
- Search by name or SKU
- Edit or delete products
- View stock levels

### Categories

- Create hierarchical categories
- Auto-generate slugs
- Edit or delete categories

### Media Library

- Add images via URL
- Copy URLs to clipboard
- Preview images

### Settings

- Change default currency (CAD/USD)
- Export all products as JSON
- Import products from JSON
- Clear all data

## Data Export/Import

### Export Products

1. Go to Settings
2. Click "Export All Products"
3. Downloads JSON file with:
   - All products
   - Pagination metadata
   - ID mapping table (for WooCommerce migration)

### Import Products

1. Prepare JSON file in the correct format
2. Go to Settings
3. Click "Import Products"
4. Select your JSON file
5. All products will be imported and page will reload

## JSON Structure

The exported JSON follows this structure:

```json
{
  "products": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "id_mapping": [
    {
      "woo_id": "12345",
      "new_id": "cmg8jxufk0004vrjwo9r8z7hz",
      "type": "product"
    }
  ]
}
```

Each product has:

- Core fields (name, slug, type, status, pricing)
- Images array
- Attributes with options and variants
- Categories
- Variants (for variable products)
- Metadata (custom fields)

## Tips & Best Practices

### Product Types

- **SIMPLE**: Use for one-time purchase products with no variations
- **VARIABLE**: Use for products with variations but no subscriptions
- **SUBSCRIPTION**: Use for subscription products with no variations
- **VARIABLE_SUBSCRIPTION**: Use for products with both variations and subscriptions

### Subscription Intervals

- 1 = Monthly
- 3 = Quarterly (every 3 months)
- 6 = Semi-annually
- 12 = Yearly

### SKU Conventions

Use a consistent format:

- Product prefix (e.g., SIL for Sildenafil)
- Variant identifier (e.g., 6T for 6 Tabs)
- Frequency identifier (e.g., M for Monthly, Q for Quarterly)
- Example: `SIL-6T-M` (Sildenafil, 6 Tabs, Monthly)

### Image URLs

For production, use S3-compatible storage:

- AWS S3
- DigitalOcean Spaces
- Cloudflare R2
- Backblaze B2

Format: `https://cdn.yoursite.com/products/image-name.webp`

### Categories

Create hierarchical categories:

- Men's Health
  - ED (Erectile Dysfunction)
  - Hair Loss
- Women's Health
  - Contraception
  - Menopause
- Weight Loss
- Skin Care

## Keyboard Shortcuts

- `Ctrl/Cmd + K`: Focus search (when implemented)
- `Tab`: Navigate between form fields
- `Enter`: Submit forms (in modals)
- `Esc`: Close modals

## Dark Mode

Toggle between Light, Dark, and System themes using the theme switcher in the header.

## Mobile Experience

The dashboard is fully responsive:

- Collapsible sidebar on mobile
- Bottom navigation bar
- Touch-friendly buttons and inputs
- Optimized forms for mobile

## Troubleshooting

### Products not saving?

- Check browser console for errors
- Ensure localStorage is enabled
- Try clearing cache and reloading

### Images not loading?

- Verify URL is valid and publicly accessible
- Check CORS settings on image host
- Use HTTPS URLs when possible

### Import failing?

- Validate JSON format
- Ensure all required fields are present
- Check that IDs are unique

## Next Steps

1. **Backend Integration**: Connect to NestJS API for real data persistence
2. **Authentication**: Add user authentication and RBAC
3. **Real S3 Upload**: Implement actual file upload to S3
4. **Order Management**: Build order processing interface
5. **Customer Management**: Add customer CRM features
6. **Analytics**: Integrate with analytics platform

## Support

For issues or questions:

1. Check the main README.md
2. Review this Quick Start guide
3. Contact the development team

Happy building! 🚀
