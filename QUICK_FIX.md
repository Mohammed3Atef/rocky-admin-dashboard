# Quick Fix: API URL Configuration

## Issue

Getting 404 errors like "Cannot POST /api/api/v1/auth/login" (notice the double `/api`)

## Root Cause

The API base URL was configured with `/api` suffix, causing the path to be duplicated.

## ✅ Solution Applied

The default configuration in `lib/config.js` has been updated:

**Before:**

```javascript
baseURL: "https://rocky-be-production.up.railway.app/api"; // ❌ Wrong
```

**After:**

```javascript
baseURL: "https://rocky-be-production.up.railway.app"; // ✅ Correct
```

## How to Use

### Option 1: Use Default Configuration (Recommended)

The app now uses the correct default URL. Just restart your dev server:

```bash
# Stop the current server (Ctrl+C)
npm run dev
```

### Option 2: Use Environment Variables

If you need to point to a different API:

1. **Create `.env.local` file** in the project root:

   ```bash
   # Copy the template
   copy env.template .env.local
   ```

2. **Edit `.env.local`** with your API URL:

   ```bash
   # IMPORTANT: Do NOT include /api at the end
   NEXT_PUBLIC_API_BASE=https://your-api-url.com
   NEXT_PUBLIC_API_DOCS_URL=https://your-api-url.com/api/docs
   ```

3. **Restart the dev server**:
   ```bash
   npm run dev
   ```

## Verification

After restarting, the login should work correctly. Check the browser DevTools Network tab - the POST request should go to:

✅ `https://rocky-be-production.up.railway.app/api/v1/auth/login`

NOT:

❌ `https://rocky-be-production.up.railway.app/api/api/v1/auth/login`

## Test Credentials

Use these credentials to test (from your Postman screenshot):

- **Email**: `moatef@gmail.com`
- **Password**: `123123`

## Need Help?

1. Make sure you've restarted the dev server after making changes
2. Clear browser cache if necessary
3. Check the browser console for any other errors
4. Verify the API is accessible at: https://rocky-be-production.up.railway.app/api/v1/auth/login

---

**Status**: ✅ Fixed in lib/config.js  
**Action Required**: Restart dev server
