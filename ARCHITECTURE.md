# Architecture Overview

This document describes the high-level architecture, design decisions, and data flows of the React Vite Boilerplate. It is intended for developers onboarding to the codebase and for reviewers evaluating architectural decisions.

For coding conventions and feature contribution rules, see [PROTOCOL.md](./PROTOCOL.md).

---

## Table of Contents

- [Guiding Principles](#guiding-principles)
- [System Layers](#system-layers)
- [Application Bootstrap](#application-bootstrap)
- [Module Breakdown](#module-breakdown)
  - [app/ — Providers & Shell](#app--providers--shell)
  - [core/ — Infrastructure](#core--infrastructure)
  - [features/ — Domain Logic](#features--domain-logic)
  - [shared/ — Reusable Primitives](#shared--reusable-primitives)
  - [routes/ — Routing & Guards](#routes--routing--guards)
- [State Management](#state-management)
  - [Redux Store Topology](#redux-store-topology)
  - [State Persistence](#state-persistence)
  - [User Slice (Auth State)](#user-slice-auth-state)
- [HTTP & API Layer](#http--api-layer)
  - [Authenticated Requests — RTK Query + baseQueryWithInterceptor](#authenticated-requests--rtk-query--basquerywithinterceptor)
  - [Public Requests — Axios httpClient](#public-requests--axios-httpclient)
  - [Token Lifecycle](#token-lifecycle)
  - [Error Normalization](#error-normalization)
- [Routing & Access Control](#routing--access-control)
  - [Route Groups](#route-groups)
  - [AccessGuard — Decision Logic](#accessguard--decision-logic)
  - [Route Meta API](#route-meta-api)
- [Feature Flags](#feature-flags)
- [Global Loading & Error UX](#global-loading--error-ux)
- [Internationalization](#internationalization)
- [Security Considerations](#security-considerations)
- [Adding New Features — Checklist](#adding-new-features--checklist)

---

## Guiding Principles

| Principle | Rationale |
|---|---|
| **Feature-based folder structure** | Co-locate everything belonging to a domain. Prevents implicit coupling across unrelated features. |
| **Strict layer boundaries** | UI knows nothing about HTTP. Slices know nothing about components. |
| **Server state ≠ client state** | TanStack Query / RTK Query own server data; Redux owns UI/client state only. |
| **Fail safely, surface clearly** | All API errors are normalized to a consistent shape and surfaced via toast. Unexpected errors are caught by `ErrorBoundary`. |
| **Guard at the route level** | Access control (auth, roles, permissions, feature flags) is centralized in `AccessGuard`, not scattered in components. |
| **Lazy load everything routable** | All page components are code-split via `React.lazy` + `Suspense`. |

---

## System Layers

```
┌─────────────────────────────────────────────────────────────────┐
│                         UI LAYER                                │
│      pages/  ·  features/*/components/  ·  shared/ui/          │
├─────────────────────────────────────────────────────────────────┤
│                       ROUTING LAYER                             │
│         routes/  ·  AccessGuard  ·  React Router DOM           │
├─────────────────────────────────────────────────────────────────┤
│                     STATE LAYER (Client)                        │
│        Redux Toolkit slices  ·  redux-persist  ·  themeSlice   │
├─────────────────────────────────────────────────────────────────┤
│                  SERVER CACHE LAYER (Server State)              │
│        RTK Query apiSlices/  ·  TanStack Query hooks           │
├─────────────────────────────────────────────────────────────────┤
│                       HTTP LAYER                                │
│    baseQueryWithInterceptor (RTK)  ·  core/http/httpClient (Axios) │
└─────────────────────────────────────────────────────────────────┘
```

Each layer only depends on the layer directly beneath it. Components never import from `core/http` directly — they use hooks or RTK Query endpoints.

---

## Application Bootstrap

```
main.jsx
  └─ <Provider store={store}>          ← Redux (includes persistedReducers)
       └─ <PersistGate>                ← Rehydrates redux-persist state from localStorage
            └─ App.jsx
                 └─ <MuiAppThemeProvider>     ← MUI theme (light/dark, driven by themeSlice)
                      └─ <ReactQueryProvider>  ← TanStack Query client (stale-time, retry)
                           ├─ <ToastContainer>  ← react-toastify (global notifications)
                           ├─ <GlobalLoadingOverlay>  ← Displays spinner on RTK Query calls
                           └─ <ErrorBoundary>
                                └─ <ParentRoute>  ← BrowserRouter + all routes
```

**Key design decisions:**
- `MuiThemeProvider` wraps everything so MUI's `useTheme` is available anywhere.
- `ReactQueryProvider` is inside the theme so query error UIs can access theme tokens.
- `ErrorBoundary` wraps only the router, keeping toasts and overlays alive during crashes.

---

## Module Breakdown

### `app/` — Providers & Shell

| File | Responsibility |
|---|---|
| `AppShell.jsx` | Root layout wrapper (nav, sidebar, content slot) |
| `providers/MuiThemeProvider.jsx` | Reads `themeSlice.mode` from Redux; creates and applies MUI `createTheme`. Light/dark switching is driven by Redux — no internal state. |
| `providers/ReactQueryProvider.jsx` | Creates and provides the TanStack Query `QueryClient` with project-wide defaults (stale time, retry policy, error handling). |

---

### `core/` — Infrastructure

Cross-cutting concerns that are **not** feature-specific.

```
core/
├── config/
│   └── featureFlags.js        # Client-side feature flag registry
├── errors/
│   ├── apiError.js            # normalizeApiError() — canonical error shape
│   └── apiErrorHandler.js     # showApiErrorToast() — toast integration
├── http/
│   └── httpClient.js          # Axios instance for public/anonymous calls
└── loading/
    ├── loadingSlice.js        # Redux counter slice (startGlobalLoading / doneGlobalLoading)
    └── GlobalLoadingOverlay.jsx  # Full-screen spinner, reads from loadingSlice
```

> **Rule:** No feature module should import directly from `core/http/httpClient` for authenticated calls. That path is for unauthenticated/public endpoints only. Authenticated calls must go through RTK Query (`features/apiSlices/`).

---

### `features/` — Domain Logic

The features directory owns all domain-specific state and API logic. It is also the home of the Redux store configuration.

```
features/
├── apiSlices/
│   ├── authApis.js            # RTK Query: login, logout endpoints
│   └── dashboardApis.js       # RTK Query: dashboard data endpoints
├── auth/
│   ├── pages/                 # Login / SignUp page components
│   └── localStorageAuth.js    # Demo auth helpers (no real backend)
├── dashboard/
│   └── ...                    # Dashboard feature components & hooks
├── slices/
│   ├── userSlice.js           # Auth state: profile, roles, permissions, isLoggedIn
│   └── themeSlice.js          # UI state: light/dark mode preference
├── baseQuery.js               # RTK Query base with interceptors (token, refresh, errors)
├── middlewares.js             # Concatenates RTK Query middleware for each api slice
├── persistors.js              # Wraps slices with redux-persist (whitelist config)
├── rootReducer.js             # Combines all reducers into one root
└── store.js                   # Configures and exports the Redux store + persistor
```

**Adding a new domain feature:**
1. Create `features/<featureName>/`
2. Add `api/`, `pages/`, `components/` sub-directories as needed
3. Create an RTK Query slice in `features/apiSlices/<featureName>Apis.js`
4. Register the reducer and middleware in `rootReducer.js` and `middlewares.js`
5. Add routes to `routes/`

---

### `shared/` — Reusable Primitives

Generic utilities that have **no awareness of business logic**.

```
shared/
├── hooks/
│   ├── useAuth.js         # Reads/writes auth state from userSlice; exposes login/logout helpers
│   ├── useApi.js          # Thin wrapper around httpClient for public API calls
│   ├── useDebounce.js     # Generic input debounce hook
│   └── useLoader.js       # Reads global loading state from loadingSlice
└── ui/
    └── ...                # Generic, design-system-level components (Button, Modal, etc.)
```

> **Rule:** Nothing inside `shared/` should import from `features/`. If a shared component needs domain data, it should receive it as props.

---

### `routes/` — Routing & Guards

```
routes/
├── index.jsx              # ParentRoute: BrowserRouter + Suspense + Routes assembly
├── publicRoutes.jsx       # Array of route config objects for unauthenticated pages
├── privateRoutes.jsx      # Array of route config objects for role/permission-gated pages
└── protectedRoutes.jsx    # Additional protected route groups
```

All route arrays are merged in `index.jsx` and each route element is wrapped with `<AccessGuard>` — a unified access control component.

---

## State Management

### Redux Store Topology

```
Redux Store
├── user          (persisted)  ← userSlice: profile, preferences, isLoggedIn, roles, permissions
├── theme         (persisted)  ← themeSlice: mode ("light" | "dark")
├── loading       (ephemeral)  ← loadingSlice: counter (number of in-flight RTK calls)
├── authApi       (ephemeral)  ← RTK Query cache for authentication endpoints
└── dashboardApi  (ephemeral)  ← RTK Query cache for dashboard endpoints
```

**Persistence rules:**
- `user`: persists `profile` and `preferences` only. `isLoggedIn`, `roles`, and `permissions` are **not** persisted — they are derived from the profile on rehydration at runtime. *(See `persistors.js`, `whitelist: ["profile", "preferences"]`)*
- `theme`: persists `mode` only.
- RTK Query caches and `loading` are **never** persisted — they are always fresh per session.

### State Persistence

`redux-persist` is configured at the slice level (not root level) via `persistors.js`. This allows fine-grained control over what is persisted per slice.

```js
// persistors.js
const userPersistConfig = {
  key: 'user',
  storage,                           // localStorage
  whitelist: ['profile', 'preferences'],
};
```

The `persistor` is exported from `store.js` and used to wrap the app in `<PersistGate>` in `main.jsx`, delaying UI render until the persisted state is rehydrated.

### User Slice (Auth State)

`userSlice` is the single source of truth for authentication state.

| Field | Type | Persisted | Description |
|---|---|---|---|
| `profile` | `object \| null` | ✅ | Full user profile object from the API |
| `preferences` | `object` | ✅ | User-specific UI preferences |
| `isLoggedIn` | `boolean` | ❌ | Derived at runtime; `false` on rehydration until explicitly set |
| `roles` | `string[]` | ❌ | Extracted from profile on `setUserProfile` |
| `permissions` | `string[]` | ❌ | Falls back to `["*"]` when empty (open access) |

**Selectors:**

```js
selectIsAuthenticated(state)   // → boolean
selectUserRoles(state)         // → string[]
selectUserPermissions(state)   // → string[] (default: ["*"])
selectAuthState(state)         // → full user slice state
```

> **Note on `["*"]` default:** `selectUserPermissions` returns `["*"]` when the permissions array is empty. This is intentional — routes that declare no required permissions are open to all authenticated users. Routes that require specific permissions must declare them explicitly in their `meta` object.

---

## HTTP & API Layer

### Authenticated Requests — RTK Query + `baseQueryWithInterceptor`

All authenticated API calls are routed through `features/baseQuery.js`. This custom base query wraps RTK's `fetchBaseQuery` and adds:

```
Request Flow (baseQueryWithInterceptor)
──────────────────────────────────────
1.  Dispatch startGlobalLoading()         ← show spinner
2.  Log request (apiLogger)
3.  Read access token from secureStorage
4.  If token is expired:
      → POST /auth/refresh-token
      → If refresh OK: store new token, continue
      → If refresh fails: clear storage, dispatch logoutUser(), return 401
5.  Execute the actual API call (fetchBaseQuery)
6.  On error:
      → normalizeApiError()
      → If 401: clear storage + dispatch logoutUser()
      → showApiErrorToast() (unless suppressToast: true)
      → return { error: normalized }
7.  On login success (/auth/login):
      → Extract + store accessToken in secureStorage
      → dispatch setUserProfile(userData)
      → Strip token from response data before returning to UI
8.  Return result
9.  Dispatch doneGlobalLoading()          ← hide spinner (finally block)
```

**Per-endpoint options** (via `extraOptions`):

| Option | Type | Default | Description |
|---|---|---|---|
| `showGlobalLoading` | `boolean` | `true` | Set to `false` to suppress global spinner for this call |
| `suppressToast` | `boolean` | `false` | Set to `true` to suppress automatic error toasts |

### Public Requests — Axios httpClient

For unauthenticated or public API calls, use the Axios instance from `core/http/httpClient`. Use this with TanStack Query hooks for automatic caching:

```js
// features/catalog/api/catalogApi.js
import httpClient from '@/core/http/httpClient';
export const fetchProducts = () => httpClient.get('/products');

// features/catalog/hooks/useProducts.js
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/catalogApi';

export const useProducts = () =>
  useQuery({ queryKey: ['products'], queryFn: fetchProducts, staleTime: 60_000 });
```

### Token Lifecycle

```
Login                         →  accessToken stored in secureStorage (encrypted localStorage)
                                 refreshToken stored in HttpOnly cookie (set by server)

Every RTK Query request       →  token read from secureStorage → attached as Bearer header
Token expired (JWT exp check) →  POST /auth/refresh-token → new token stored
Refresh token expired         →  logoutUser() dispatched → user redirected to /login
Logout (manual)               →  POST /auth/logout → secureStorage cleared → logoutUser()
```

### Error Normalization

`normalizeApiError()` in `core/errors/apiError.js` converts any error shape (Axios, RTK Query `fetchBaseQuery`, plain JS errors) into a consistent structure:

```ts
{
  code: "UNAUTHORIZED" | "NETWORK_ERROR" | "SERVER_ERROR" | "API_ERROR" | "UNKNOWN_ERROR",
  status: number | "UNKNOWN",
  userMessage: string,   // i18n-translated, safe to display directly in UI
  details: any,          // raw response data for debugging
}
```

| HTTP Status | Normalized Code | User Message |
|---|---|---|
| 401 | `UNAUTHORIZED` | `errors.unauthorized` (i18n key) |
| 500 | `SERVER_ERROR` | `errors.server` |
| 0 (offline) | `NETWORK_ERROR` | `errors.network` |
| Axios no-response | `NETWORK_ERROR` | `errors.network` |
| Other | `API_ERROR` | `response.data.message` or `errors.apiError` |
| Null / unknown | `UNKNOWN_ERROR` | `errors.generic` |

---

## Routing & Access Control

### Route Groups

| File | Purpose | Typical `meta` |
|---|---|---|
| `publicRoutes.jsx` | Login, SignUp, marketing pages | `{ public: true }` |
| `privateRoutes.jsx` | Authenticated, role-gated pages | `{ roles: ['admin'] }` |
| `protectedRoutes.jsx` | General authenticated routes | `{}` or `{ permissions: ['read:data'] }` |

### AccessGuard — Decision Logic

`AccessGuard` (`src/utils/AccessGuard.jsx`) is the single enforcement point for all route-level access control. **Every route in the app is wrapped with it.**

```
AccessGuard Decision Tree
──────────────────────────
1. meta.public && isAuthenticated?
      → Redirect to "/"  (prevent logged-in users hitting login page)

2. meta.flags.length > 0?
      → Check each flag via isFeatureEnabled()
      → Any flag disabled? → Redirect to "/"

3. meta.roles.length > 0 && !isAuthenticated?
      → Redirect to "/login"  (force login)

4. meta.roles.length > 0?
      → Does userRoles include any required role?
      → No? → Redirect to "/"

5. meta.permissions.length > 0?
      → Does userPermissions include any required permission?
      → No? → Redirect to "/"

6. All checks pass → render children
```

Each failed check dispatches a user-visible toast notification before redirecting.

### Route Meta API

```js
// Route definition example
{
  path: '/admin/users',
  element: <UserManagementPage />,  // React.lazy wrapped
  meta: {
    public: false,         // (default) requires authentication
    roles: ['admin'],      // at least one role must match
    permissions: ['manage:users'],  // at least one permission must match
    flags: ['enableAdminPanel'],    // ALL flags must be enabled
  }
}
```

| `meta` field | Type | Behaviour |
|---|---|---|
| `public` | `boolean` | If `true`, redirects authenticated users away |
| `roles` | `string[]` | User must have at least one of these roles |
| `permissions` | `string[]` | User must have at least one of these permissions |
| `flags` | `string[]` | All feature flags must be enabled |

**Omitting a field means no restriction is enforced for that check.**

---

## Feature Flags

Feature flags are managed in `core/config/featureFlags.js`. This is a static client-side registry for now, but it is architected to be replaced by a backend-fetched remote config.

```js
// core/config/featureFlags.js
const featureFlags = {
  newDashboard: false,
  enableAdminPanel: true,
};

export const isFeatureEnabled = (flagKey) => Boolean(featureFlags?.[flagKey]);
```

**Usage in `AccessGuard`:** Route-level flag gating is handled automatically via the `meta.flags` array.

**Usage in components** (fine-grained UI toggling):
```js
import { isFeatureEnabled } from '@/core/config/featureFlags';

{isFeatureEnabled('newDashboard') && <NewDashboardWidget />}
```

> **Roadmap:** Replace the static registry with an async loader that fetches flags from the backend on app init, caches them in Redux or a React context, and refreshes them on re-authentication.

---

## Global Loading & Error UX

### Global Loading

`loadingSlice` (in `core/loading/`) maintains a **counter** of active RTK Query requests:

```
startGlobalLoading()  →  counter++
doneGlobalLoading()   →  counter--
counter > 0           →  <GlobalLoadingOverlay> renders a full-screen spinner
```

The counter approach (rather than a boolean) correctly handles concurrent requests — the overlay stays visible until all in-flight calls complete.

Individual RTK Query endpoints can opt out:
```js
extraOptions: { showGlobalLoading: false }
```

### Error Boundaries

`components/errorComponents/ErrorBoundary` wraps `<ParentRoute>`. Any uncaught render error in any page component will be caught here and render a fallback UI instead of crashing the entire app. Providers (theme, query, toast) live outside the boundary and remain functional.

### Toast Notifications

`react-toastify`'s `<ToastContainer>` is mounted once at the `App.jsx` level. Error toasts are triggered via `showApiErrorToast()` in `core/errors/apiErrorHandler.js`, which calls `toast.error(normalized.userMessage)`. Access guard failures also use `toast.error/warn/info`.

---

## Internationalization

`i18next` + `react-i18next` handle all user-facing strings. The setup lives in `src/i18n/`.

- Error messages in `normalizeApiError()` are resolved through the `t()` helper, so they are automatically translated based on the active locale.
- To add a new locale: add a JSON file in `src/i18n/` and register it in the i18n config.

---

## Security Considerations

| Concern | Mitigation |
|---|---|
| XSS | `DOMPurify` sanitizes any HTML rendered from user input or API responses |
| Token exposure | Access tokens stored in `secureStorage` (encrypted via `crypto-js`); refresh tokens in `HttpOnly` cookies (server-managed) |
| Sensitive data logging | `apiLogger` is a dev-only utility — it should be a no-op in production |
| RBAC bypass | Access control enforced server-side; client-side guards are UX-only |
| ESLint security plugin | `eslint-plugin-security` is configured to flag common JS security pitfalls |
| Redux DevTools | DevTools are disabled in production via `devTools: env.mode !== 'production'` |

> **Important:** Client-side RBAC (`AccessGuard`, `selectUserRoles`, `selectUserPermissions`) is for **user experience only**. It prevents unauthorized navigation but does **not** replace server-side authorization. Every protected API endpoint must enforce its own authorization independently.

---

## Adding New Features — Checklist

```
[ ] Create src/features/<featureName>/
       ├── api/                ← API wrappers or RTK Query endpoints
       ├── pages/              ← React.lazy-loaded page components
       └── components/         ← Feature-specific presentational components

[ ] If using RTK Query:
       ├── Create features/apiSlices/<featureName>Apis.js
       ├── Register reducer in features/rootReducer.js
       └── Register middleware in features/middlewares.js

[ ] Add route definitions to routes/publicRoutes.jsx
    or routes/privateRoutes.jsx (wrap element in React.lazy)

[ ] Add route meta (roles, permissions, flags) as needed

[ ] Add i18n keys for any new user-facing strings

[ ] Write tests in src/tests/ or co-located __tests__/ directories

[ ] Run quality gates before opening a PR:
       npm run lint
       npm run format:check
       npm run test
```
