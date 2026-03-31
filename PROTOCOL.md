## Project Protocol

### 1. Folder & Feature Rules

- Every new feature lives under `src/features/<featureName>/` and may contain:
  - `api/`: API wrappers or RTK Query slices
  - `pages/`: routeable pages
  - `components/`: feature-specific presentational components
- Shared elements go into `src/shared/`:
  - `shared/ui/` for generic components (Button, Header, Modals, etc.)
  - `shared/hooks/` for reusable hooks (useDebounce, useAuth-like helpers).

### 2. Theming & Styling

- Use **Material UI** for all interactive components and typography.
- Use **Tailwind** for layout utilities (flex, grid, spacing, responsive).
- Do **not** hard-code colors:
  - Use MUI `theme.palette` via `sx` prop when possible.
  - Use Tailwind semantic colors configured in `tailwind.config.js`.

### 3. HTTP & APIs

- For authenticated APIs, go through RTK Query / `baseQueryWithInterceptor`.
- For anonymous/public APIs:
  - Use `core/http/httpClient`.
  - Keep endpoint-specific code in `features/<feature>/api/`.
- Normalize errors with `core/errors/apiError` if they connect to global flows.

### 4. State Management

- Use **Redux Toolkit** only for:
  - Auth/user state
  - Global flags (theme, feature flags, global loading counters)
- Use **TanStack Query or RTK Query** for server data.
- Avoid prop drilling:
  - Prefer hooks (`useAuth`, `useThemeMode`, `useQuery`).
  - Use context only if Redux is not appropriate.

### 5. Routing

- Define routes in `src/routes/*`.
- Guard protected routes with `AccessGuard` and route `meta`:
  - `meta.public`, `meta.roles`, `meta.permissions`, `meta.flags`.
- Lazy load route components using `React.lazy` + `Suspense`.

