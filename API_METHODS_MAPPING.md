# API Methods Mapping

## Issue

The generated API client has flat method names (like `findAll4`, `create4`) instead of nested objects (like `apiClient.categories.findAll`).

## Generated API Method Names

Based on the generated `lib/Api.ts`, here are the actual method names:

### Categories

- ✅ `findAll4()` - Get all categories
- ✅ `create4()` - Create category
- ✅ `findOne4()` - Get one category
- ✅ `update4()` - Update category
- ✅ `remove2()` - Delete category
- ✅ `findTree()` - Get category tree

### Products

Need to search for: `findAll3`, `create3`, `findOne3`, `update3`, `remove` etc.

### Orders

Need to search for: `findAll2`, `create2`, `findOne2`, `update2`, etc.

### Posts

Need to search for: `findAll`, `create`, `findOne`, `update`, `remove` etc.

### Users

Need to search for: `getProfile`, `updateProfile`, `changePassword`, etc.

### Cart

Need to search for: `getCart`, `addToCart`, `updateCartItem`, `removeFromCart`, `clearCart`

## Fixed Files

- ✅ `hooks/api/useCategories.js` - FIXED

## Files That Need Fixing

Run these searches to find the correct method names:

```bash
# Search for product methods
grep -n "product\|Product" lib/Api.ts

# Search for order methods
grep -n "order\|Order" lib/Api.ts

# Search for post methods
grep -n "post\|Post" lib/Api.ts

# Search for user/profile methods
grep -n "user\|User\|profile" lib/Api.ts

# Search for cart methods
grep -n "cart\|Cart" lib/Api.ts
```

## Quick Reference

The pattern is that duplicate method names get numbered suffixes:

- First occurrence: `findAll`
- Second: `findAll2`
- Third: `findAll3`
- Fourth: `findAll4`

So if you see `@originalName findAll` and `@duplicate`, check the actual method name (e.g., `findAll4`).
