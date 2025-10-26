# Authentication System

Complete guide to the authentication system in Rocky Admin Dashboard.

## Overview

The authentication system is built with:

- **Token-based auth**: JWT access tokens + refresh tokens
- **Automatic token refresh**: Seamless re-authentication on token expiry
- **Route protection**: Client-side guards for protected routes
- **Context API**: Global auth state management
- **localStorage**: Persistent auth state across sessions

## Architecture

```
┌─────────────────────┐
│   AuthProvider      │  ← Global auth state
│   (Context)         │
└──────────┬──────────┘
           │
           ├─→ useAuth() hook
           ├─→ ProtectedRoute
           └─→ Login/Logout flows
                  │
                  ↓
           ┌─────────────┐
           │  apiClient  │  ← API calls with auto-token injection
           └─────────────┘
                  │
                  ↓
           ┌─────────────┐
           │  Rocky API  │  ← Backend
           └─────────────┘
```

## Components

### 1. AuthProvider (`/providers/AuthProvider.jsx`)

Global authentication state provider. Wraps the entire app.

**Features:**

- Manages user state
- Handles login/logout/register
- Persists auth across page reloads
- Provides auth context to all components

**State:**

```javascript
{
  user: {...},           // Current user object
  isLoading: false,      // Loading state
  isAuthenticated: true, // Auth status
}
```

**Methods:**

```javascript
{
  login(email, password),
  logout(),
  register(userData),
  refreshUser(),
  updateProfile(updates),
  changePassword(current, new),
}
```

### 2. useAuth Hook (`/hooks/useAuth.js`)

React hook to access auth context.

**Usage:**

```javascript
import { useAuth } from "@/hooks/useAuth";

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();

  // Use auth state and methods...
}
```

### 3. ProtectedRoute (`/components/auth/ProtectedRoute.jsx`)

Component to protect routes from unauthenticated access.

**Usage:**

```javascript
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function DashboardLayout({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
```

### 4. TokenManager (`/lib/apiClient.js`)

Utility for managing auth tokens.

**Methods:**

```javascript
TokenManager.getAccessToken();
TokenManager.getRefreshToken();
TokenManager.saveTokens(access, refresh);
TokenManager.clearTokens();
TokenManager.saveUser(user);
TokenManager.getUser();
```

## Usage Examples

### Login Flow

```javascript
"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await login(email, password);

    if (result.success) {
      router.push("/dashboard");
    } else {
      setError(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
      {error && <p>{error}</p>}
    </form>
  );
}
```

### Protected Dashboard

```javascript
"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();

  return (
    <ProtectedRoute>
      <div>
        <header>
          <span>Welcome, {user?.first_name}</span>
          <button onClick={logout}>Logout</button>
        </header>
        <main>{children}</main>
      </div>
    </ProtectedRoute>
  );
}
```

### Conditional Rendering

```javascript
import { useAuth } from "@/hooks/useAuth";

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header>
      {isAuthenticated ? (
        <div>
          <span>{user?.email}</span>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <Link href="/login">Login</Link>
      )}
    </header>
  );
}
```

### Update Profile

```javascript
import { useAuth } from "@/hooks/useAuth";

export default function ProfileForm() {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await updateProfile(formData);

    if (result.success) {
      alert("Profile updated!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={formData.first_name}
        onChange={(e) =>
          setFormData({ ...formData, first_name: e.target.value })
        }
      />
      <button type="submit">Save</button>
    </form>
  );
}
```

### Change Password

```javascript
import { useAuth } from "@/hooks/useAuth";

export default function ChangePasswordForm() {
  const { changePassword } = useAuth();
  const [current, setCurrent] = useState("");
  const [newPass, setNewPass] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await changePassword(current, newPass);

    if (result.success) {
      alert("Password changed!");
      setCurrent("");
      setNewPass("");
    } else {
      alert(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="password"
        value={current}
        onChange={(e) => setCurrent(e.target.value)}
        placeholder="Current password"
      />
      <input
        type="password"
        value={newPass}
        onChange={(e) => setNewPass(e.target.value)}
        placeholder="New password"
      />
      <button type="submit">Change Password</button>
    </form>
  );
}
```

## Token Lifecycle

### Initial Login

1. User submits email/password
2. API returns `access_token`, `refresh_token`, and `user` data
3. Tokens saved to localStorage
4. User state updated in context
5. Redirect to dashboard

### API Requests

1. Request interceptor adds `Authorization: Bearer {access_token}` header
2. Request sent to API
3. If 401 error:
   - Try to refresh token
   - Retry original request
   - If refresh fails, logout and redirect to login

### Logout

1. Call API logout endpoint (optional)
2. Clear tokens from localStorage
3. Clear user state
4. Redirect to login page

### Token Refresh

- Automatic on 401 errors
- Uses `refresh_token` to get new `access_token`
- Updates stored tokens
- Retries failed request

## Security Best Practices

### Token Storage

- **Current**: localStorage (client-side)
- **Production**: Consider using httpOnly cookies for refresh tokens

### Token Expiry

- **Access token**: 24 hours (from API)
- **Refresh token**: 7 days (from API)

### HTTPS

- Always use HTTPS in production
- Tokens transmitted over secure connections only

### XSS Protection

- Sanitize user inputs
- Use Content Security Policy headers
- Don't store sensitive data in localStorage if avoidable

## Testing

### Test Credentials

```
Email: admin@rocky.com
Password: admin123
```

### Manual Testing

1. Navigate to `/login`
2. Enter test credentials
3. Click "Sign In"
4. Should redirect to `/dashboard`
5. User info should appear in header
6. Click "Logout"
7. Should redirect to `/login`
8. Try accessing `/dashboard` without login
9. Should redirect to `/login`

## Troubleshooting

### "useAuth must be used within an AuthProvider"

- Ensure `AuthProvider` wraps your component tree
- Check that `app/layout.jsx` includes `<AuthProvider>`

### Infinite redirect loop

- Check that login page is NOT wrapped in `ProtectedRoute`
- Ensure auth state is properly initialized

### Token not persisting across page reloads

- Check browser localStorage (DevTools → Application → Local Storage)
- Verify `TokenManager.saveTokens()` is called after login
- Check for errors in browser console

### 401 errors after login

- Verify API endpoint is correct in `.env.local`
- Check that token is being sent in Authorization header
- Inspect network requests in DevTools

## API Endpoints Used

- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/register` - Register
- `POST /api/v1/auth/logout` - Logout
- `POST /api/v1/auth/refresh` - Refresh token
- `GET /api/v1/users/profile` - Get current user
- `PATCH /api/v1/users/profile` - Update profile
- `POST /api/v1/users/change-password` - Change password

## Future Enhancements

- [ ] OAuth integration (Google, Facebook)
- [ ] Two-factor authentication
- [ ] Session management (view active sessions)
- [ ] Password reset flow
- [ ] Email verification
- [ ] Role-based access control (RBAC)
- [ ] Remember me functionality
- [ ] Account lockout after failed attempts
