# Authentication Quick Start

## 🚀 Quick Setup (Already Done!)

The authentication system is fully configured and ready to use.

## 📁 Key Files

### Core Auth Files

- `providers/AuthProvider.jsx` - Global auth state management
- `hooks/useAuth.js` - Auth hook for components
- `lib/apiClient.js` - API client with auto token handling
- `lib/authUtils.js` - Helper utilities for auth

### Components

- `components/auth/ProtectedRoute.jsx` - Route protection wrapper
- `app/login/page.jsx` - Login page
- `app/dashboard/layout.jsx` - Protected dashboard with user info

## 🎯 Common Tasks

### 1. Login a User

```javascript
import { useAuth } from "@/hooks/useAuth";

function LoginForm() {
  const { login } = useAuth();

  const handleLogin = async () => {
    const result = await login("admin@rocky.com", "admin123");
    if (result.success) {
      // Redirect or show success
    }
  };
}
```

### 2. Get Current User

```javascript
import { useAuth } from "@/hooks/useAuth";

function UserProfile() {
  const { user, isAuthenticated } = useAuth();

  return isAuthenticated ? <div>Welcome, {user.email}!</div> : null;
}
```

### 3. Protect a Route

```javascript
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function AdminPage() {
  return (
    <ProtectedRoute>
      <div>Protected content</div>
    </ProtectedRoute>
  );
}
```

### 4. Logout

```javascript
import { useAuth } from "@/hooks/useAuth";

function LogoutButton() {
  const { logout } = useAuth();

  return <button onClick={logout}>Logout</button>;
}
```

### 5. Check User Roles

```javascript
import { useAuth } from "@/hooks/useAuth";
import { isAdmin } from "@/lib/authUtils";

function AdminPanel() {
  const { user } = useAuth();

  if (!isAdmin(user)) {
    return <div>Access denied</div>;
  }

  return <div>Admin panel</div>;
}
```

## 🔑 Test Credentials

```
Email: admin@rocky.com
Password: admin123
```

## 🧪 Testing the Auth Flow

### Manual Test Steps:

1. **Start the dev server:**

   ```bash
   npm run dev
   ```

2. **Visit login page:**

   - Go to http://localhost:3000/login
   - Enter test credentials
   - Click "Sign In"

3. **Verify redirect:**

   - Should redirect to http://localhost:3000/dashboard
   - User name should appear in header

4. **Test protected route:**

   - Open new incognito window
   - Try to access http://localhost:3000/dashboard
   - Should redirect to login

5. **Test logout:**
   - Click "Logout" button in dashboard
   - Should redirect to login
   - Try accessing dashboard again - should redirect to login

## 📊 Auth State Flow

```
┌─────────────┐
│   Landing   │
│    Page     │
└──────┬──────┘
       │
       ↓
┌─────────────┐
│    Login    │
│    Page     │
└──────┬──────┘
       │ (submit credentials)
       ↓
┌─────────────┐
│  API Login  │
└──────┬──────┘
       │ (returns tokens + user)
       ↓
┌─────────────┐
│   Save to   │
│ localStorage│
└──────┬──────┘
       │
       ↓
┌─────────────┐
│  Dashboard  │ ← Protected by ProtectedRoute
│  (Auth OK)  │
└─────────────┘
```

## 🛡️ Auth Features

- ✅ Email/password login
- ✅ User registration
- ✅ Automatic token injection on API calls
- ✅ Automatic token refresh on 401
- ✅ Route protection
- ✅ Persistent auth (localStorage)
- ✅ User profile management
- ✅ Password change
- ✅ Logout

## 🔧 Configuration

### API Endpoints (configured in `.env.local`)

```env
NEXT_PUBLIC_API_BASE=https://rocky-be-production.up.railway.app/api
```

### Token Storage

- Location: `localStorage`
- Keys: `access_token`, `refresh_token`, `user`

### Token Lifecycle

- **Access token**: Auto-injected on every API request
- **Refresh token**: Used to get new access token on 401
- **Auto-refresh**: Handled by axios interceptors

## 🐛 Troubleshooting

### Issue: "useAuth must be used within AuthProvider"

**Fix:** Make sure component is inside `<AuthProvider>` in `app/layout.jsx`

### Issue: Redirect loop on login

**Fix:** Check that `/login` page is NOT wrapped in `ProtectedRoute`

### Issue: 401 errors after login

**Fix:**

1. Check API base URL in `.env.local`
2. Verify tokens are saved: check DevTools → Application → Local Storage
3. Check network requests for Authorization header

### Issue: Can't access dashboard after login

**Fix:** Clear localStorage and try again:

```javascript
localStorage.clear();
```

## 📚 More Documentation

- **Full Auth Guide**: `docs/AUTHENTICATION.md`
- **API Reference**: `docs/API_REFERENCE.md`
- **API Examples**: `lib/apiExamples.js`

## 🎨 Customization

### Change redirect after login:

Edit `app/login/page.jsx`:

```javascript
if (result.success) {
  router.push("/your-custom-route");
}
```

### Add custom auth logic:

Edit `providers/AuthProvider.jsx` and add your custom methods

### Change token storage:

Edit `lib/apiClient.js` → `TokenManager` to use cookies or sessionStorage
