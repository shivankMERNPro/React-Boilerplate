# ⚡ React Vite Boilerplate

<div align="center">

A production-ready, batteries-included React + Vite starter template with enterprise-grade tooling and architecture.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?logo=reactquery&logoColor=white)](https://tanstack.com/query)
[![MUI](https://img.shields.io/badge/MUI-7-007FFF?logo=mui&logoColor=white)](https://mui.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Architecture](#-architecture)
- [State Management](#-state-management)
- [Routing & Guards](#-routing--guards)
- [Styling Guide](#-styling-guide)
- [HTTP & API Layer](#-http--api-layer)
- [Internationalization](#-internationalization)
- [Testing](#-testing)
- [Code Quality](#-code-quality)
- [Git Hooks](#-git-hooks)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

This boilerplate provides a scalable, maintainable foundation for building modern React applications. It is designed with:

- **Feature-based architecture** — code is co-located by domain, not type
- **Strict separation of concerns** — UI, state, API, and routing layers are isolated
- **Developer ergonomics** — HMR, path aliases, auto-formatting, and pre-commit hooks included out of the box
- **Security** — payload encryption via `crypto-js`, XSS protection via `DOMPurify`, and security-focused ESLint rules

> **Tip:** This is a JavaScript boilerplate. For a TypeScript variant, see the [Vite TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) and apply these patterns on top.

---

## 🛠 Tech Stack

| Category | Library | Version | Purpose |
|:---|:---|:---:|:---|
| **UI Framework** | React | ^19.1 | Core view layer |
| **Build Tool** | Vite | ^7.1 | Lightning-fast dev server & bundler |
| **Routing** | React Router DOM | ^7.9 | Client-side routing & nested routes |
| **Global State** | Redux Toolkit + react-redux | ^2.9 | Client/auth/UI state management |
| **Server State** | TanStack Query | ^5.95 | Async data fetching, caching & sync |
| **UI Components** | Material UI (MUI) | ^7.3 | Component library with theme system |
| **Styling** | Tailwind CSS | ^3.4 | Utility-first layout & spacing |
| **Forms** | React Hook Form + Zod | ^7.72 / ^4.3 | Performant forms with schema validation |
| **HTTP Client** | Axios | ^1.14 | Public / anonymous API calls |
| **State Persistence** | redux-persist | ^6.0 | Persist Redux slices to localStorage |
| **Encryption** | crypto-js | ^4.2 | Encrypt tokens in localStorage |
| **Sanitization** | DOMPurify | ^3.3 | XSS protection for rendered HTML |
| **i18n** | i18next + react-i18next | ^26 / ^17 | Multi-language support |
| **Charts** | Recharts | ^3.8 | Composable data visualizations |
| **Error Boundaries** | react-error-boundary | ^6.1 | Graceful render error recovery |
| **Testing** | Vitest + Testing Library | ^4.0 / ^16.3 | Unit & component testing in jsdom |
| **Linting** | ESLint | ^9.38 | Static code analysis |
| **Formatting** | Prettier | ^3.6 | Opinionated code formatter |
| **Git Hooks** | Husky + lint-staged | ^8.0 / ^16.2 | Pre-commit quality enforcement |

---

## 📁 Project Structure

```
react-vite-boilerplate/
├── public/                     # Static assets served as-is
├── src/
│   ├── app/                    # App shell & global providers
│   │   ├── AppShell.jsx        # Root layout component
│   │   └── providers/
│   │       ├── MuiThemeProvider.jsx    # MUI light/dark theme setup
│   │       └── ReactQueryProvider.jsx  # TanStack Query client config
│   │
│   ├── core/                   # Cross-cutting infrastructure
│   │   ├── config/             # App-wide constants & feature flags
│   │   ├── errors/             # Normalized API error model (apiError)
│   │   ├── http/               # Axios httpClient instance
│   │   └── loading/            # Global loading state utilities
│   │
│   ├── features/               # Domain-driven feature modules
│   │   ├── apiSlices/          # RTK Query API slice definitions
│   │   ├── auth/               # Authentication feature
│   │   │   ├── pages/          # Login / SignUp pages
│   │   │   └── localStorageAuth.js
│   │   ├── dashboard/          # Dashboard feature
│   │   ├── slices/             # Redux slices (userSlice, themeSlice, …)
│   │   ├── baseQuery.js        # RTK Query baseQuery with interceptors
│   │   ├── middlewares.js      # Redux middleware config
│   │   ├── persistors.js       # redux-persist configuration
│   │   ├── rootReducer.js      # Combined root reducer
│   │   └── store.js            # Redux store
│   │
│   ├── shared/                 # Reusable building blocks
│   │   ├── hooks/              # Custom hooks
│   │   │   ├── useAuth.js      # Auth state + actions
│   │   │   ├── useApi.js       # Generic API helper
│   │   │   ├── useDebounce.js  # Input debounce
│   │   │   └── useLoader.js    # Loading state helper
│   │   └── ui/                 # Generic UI components (Button, Modal, …)
│   │
│   ├── routes/                 # Route definitions & guards
│   │   ├── index.jsx           # Root router config
│   │   ├── publicRoutes.jsx    # Unauthenticated routes
│   │   ├── privateRoutes.jsx   # Authenticated routes (role/permission gated)
│   │   └── protectedRoutes.jsx # Route-level access guard wrapper
│   │
│   ├── i18n/                   # Internationalization setup & locale files
│   ├── consts/                 # App-wide constants
│   ├── utils/                  # Pure utility/helper functions
│   ├── tests/                  # Global test setup & utilities
│   ├── pages/                  # Top-level page components (non-feature)
│   ├── components/             # Global shared components
│   ├── App.jsx                 # App entry component
│   └── main.jsx                # React DOM render entry point
│
├── .env.example                # Environment variable template
├── .gitignore
├── .husky/                     # Git hook scripts
├── eslint.config.js
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── ARCHITECTURE.md             # High-level architecture decisions
├── PROTOCOL.md                 # Contribution & coding conventions
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Minimum Version | Notes |
|:---|:---:|:---|
| Node.js | 18.x | LTS recommended; required for Vite 7 |
| npm | 9.x | Comes bundled with Node.js 18+ |

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/shivankMERNPro/react-vite-boilerplate.git
cd react-vite-boilerplate

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# → Edit .env with your values (see Environment Variables section)

# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173** with Hot Module Replacement (HMR) enabled.

---

## 🔐 Environment Variables

Copy `.env.example` to `.env` and fill in the values. All client-side variables **must** be prefixed with `VITE_` to be exposed to the browser bundle.

```env
# Base URL for your backend API
VITE_API_BASE_URL=http://localhost:3000

# Secret key used by crypto-js for payload encryption
# ⚠️ Use a long, random, unique secret in production — never commit the real value
VITE_ENCRYPTION_KEY=change-me-to-a-long-random-secret
```

> **Warning:** Never commit your real `.env` file. It is listed in `.gitignore` by default.

---

## 📦 Available Scripts

| Script | Category | Description |
|:---|:---:|:---|
| `npm run dev` | 🚀 Development | Start the Vite dev server with Hot Module Replacement |
| `npm run build` | 📦 Build | Compile & bundle for production → outputs to `dist/` |
| `npm run preview` | 📦 Build | Serve the production `dist/` build locally for verification |
| `npm run lint` | ✅ Quality | Run ESLint across all `.js` / `.jsx` files |
| `npm run lint:fix` | ✅ Quality | Run ESLint and automatically fix all fixable issues |
| `npm run format` | ✅ Quality | Format all source files in-place with Prettier |
| `npm run format:check` | ✅ Quality | Check formatting (CI-safe — no file writes) |
| `npm run test` | 🧪 Testing | Run the full Vitest test suite once |
| `npm run test:watch` | 🧪 Testing | Run tests in interactive watch mode |
| `npm run test:coverage` | 🧪 Testing | Run tests and generate a coverage report |
| `npm run clean` | 🧹 Maintenance | Delete `dist/` and Vite's internal build cache |

---

## 🏛 Architecture

This project follows a **Feature-based architecture** with clear layer boundaries. For a detailed breakdown, see [ARCHITECTURE.md](./ARCHITECTURE.md).

### Layers at a Glance

```
┌──────────────────────────────────────────────┐
│                  UI Layer                    │
│  (pages, features/*/components, shared/ui)   │
├──────────────────────────────────────────────┤
│               State Layer                    │
│    (Redux Toolkit slices, redux-persist)     │
├──────────────────────────────────────────────┤
│               Server Cache Layer             │
│  (TanStack Query hooks / RTK Query slices)   │
├──────────────────────────────────────────────┤
│               HTTP Layer                     │
│    (core/http/httpClient, baseQuery.js)      │
└──────────────────────────────────────────────┘
```

### Adding a New Feature

| Step | Action | Location |
|:---:|:---|:---|
| 1 | Create the feature folder | `src/features/<featureName>/` |
| 2 | Add `api/` sub-directory for API wrappers or RTK Query slices | `src/features/<featureName>/api/` |
| 3 | Add `pages/` for routable, lazy-loaded page components | `src/features/<featureName>/pages/` |
| 4 | Add `components/` for feature-specific UI components | `src/features/<featureName>/components/` |
| 5 | Create an RTK Query API slice (if using authenticated endpoints) | `src/features/apiSlices/<featureName>Apis.js` |
| 6 | Register the new reducer & middleware | `src/features/rootReducer.js` + `middlewares.js` |
| 7 | Define and register routes with `meta` guards | `src/routes/privateRoutes.jsx` or `publicRoutes.jsx` |

For detailed conventions, see [PROTOCOL.md](./PROTOCOL.md).

---

## 🗂 State Management

This project uses **two complementary state management strategies**:

### Redux Toolkit — Client / Global State

Use Redux for state that is **not bound to a server resource**:

- Auth / user session
- Theme preference (light/dark)
- Feature flags
- Global UI flags (loading counters, modal open states)

State is persisted to `localStorage` via `redux-persist`. Configure what is blacklisted/whitelisted in `src/features/persistors.js`.

### TanStack Query / RTK Query — Server State

Use these for any data that comes **from an API**:

- **TanStack Query** (via `useQuery` / `useMutation`) for public or anonymous APIs
- **RTK Query** (via `apiSlices/`) for authenticated endpoints that integrate tightly with Redux

This keeps your Redux store clean of server-fetched data and gives you automatic caching, background refetching, and stale-time management for free.

---

## 🛡 Routing & Guards

Routes are defined in `src/routes/` and split into three groups:

| File | Typical `meta` | Description |
|:---|:---:|:---|
| `publicRoutes.jsx` | `{ public: true }` | Pages accessible without authentication (Login, SignUp) |
| `privateRoutes.jsx` | `{ roles: ['admin'] }` | Role-gated pages; redirects to `/login` if not authenticated |
| `protectedRoutes.jsx` | `{ permissions: ['read:data'] }` | Permission-gated pages checked via `AccessGuard` |

### Route Guard — `meta` Field Reference

Every route accepts a `meta` object. `AccessGuard` enforces all declared fields in order:

| `meta` Field | Type | Guard Behaviour | Redirect on Failure |
|:---|:---:|:---|:---:|
| `public` | `boolean` | Redirects already-authenticated users away from this route | `/` |
| `flags` | `string[]` | All listed feature flags **must** be enabled via `featureFlags.js` | `/` |
| `roles` | `string[]` | User must hold **at least one** of the listed roles | `/login` or `/` |
| `permissions` | `string[]` | User must hold **at least one** of the listed permissions | `/` |

```js
// Example route definition
{
  path: '/admin',
  element: <AdminPage />,   // wrap with React.lazy for code-splitting
  meta: {
    roles: ['admin'],
    permissions: ['manage:users'],
    flags: ['enableAdminPanel'],
  }
}
```

All route components are **lazy-loaded** via `React.lazy` + `Suspense` for optimal bundle splitting.

---

## 🎨 Styling Guide

This project combines two styling systems for maximum flexibility and consistency. For full conventions, see [PROTOCOL.md](./PROTOCOL.md).

| Concern | Tool | How to Use |
|:---|:---:|:---|
| Interactive components & typography | **Material UI** | `sx` prop with `theme.palette.*` tokens |
| Layout, spacing, flex/grid, responsive | **Tailwind CSS** | Utility classes directly on JSX elements |
| Global resets & CSS custom properties | **`src/index.css`** | Root-level variables and resets only |
| Theme tokens (colors, typography, shape) | **`MuiThemeProvider.jsx`** | Centralized MUI `createTheme()` config |

### Styling Rules

| Rule | ✅ Do | ❌ Avoid |
|:---|:---|:---|
| Colors | Use `theme.palette.*` or Tailwind semantic tokens | Hard-coded hex/rgb values |
| Layout | Use Tailwind utility classes for spacing & grid | `style={{ margin: '…' }}` inline styles |
| Component variants | Extend MUI theme in `MuiThemeProvider.jsx` | One-off `sx` overrides for shared components |
| Responsive design | Tailwind breakpoint prefixes (`sm:`, `md:`, `lg:`) | `@media` queries in component files |

---

## 🌐 HTTP & API Layer

### Public / Unauthenticated Requests

Use the pre-configured Axios instance from `src/core/http/httpClient`:

```js
// features/dashboard/api/postsApi.js
import httpClient from '@/core/http/httpClient';

export const fetchPosts = () => httpClient.get('/posts');
```

Pair it with TanStack Query in your component or custom hook:

```js
import { useQuery } from '@tanstack/react-query';
import { fetchPosts } from '../api/postsApi';

export const usePosts = () =>
  useQuery({ queryKey: ['posts'], queryFn: fetchPosts });
```

### Authenticated Requests

Use RTK Query API slices in `src/features/apiSlices/`. These go through `src/features/baseQuery.js` which attaches auth headers and handles token refresh interceptors automatically.

### Error Handling

API errors are normalized through `src/core/errors/apiError.js`. This produces a consistent error shape across both RTK Query and manual Axios calls, which is consumed by global error boundaries and UI feedback (toasts).

---

## 🌍 Internationalization

i18n is handled by **i18next** + **react-i18next**.

- Configuration lives in `src/i18n/`
- Add new locale JSON files per language
- Use the `useTranslation` hook in components:

```jsx
import { useTranslation } from 'react-i18next';

const MyComponent = () => {
  const { t } = useTranslation();
  return <h1>{t('dashboard.welcome')}</h1>;
};
```

---

## 🧪 Testing

Tests are powered by **Vitest** + **@testing-library/react** and run in a `jsdom` environment.

```bash
# Run all tests once
npm run test

# Watch mode (re-runs on file changes)
npm run test:watch

# Generate coverage report
npm run test:coverage
```

Test files should live alongside the code they test or in `src/tests/`.

Global test setup (custom matchers, mock providers) is in `src/tests/setup.js`.

---

## ✅ Code Quality

### ESLint

```bash
npm run lint        # Check for issues
npm run lint:fix    # Auto-fix where possible
```

The config in `eslint.config.js` extends:
- `@eslint/js` recommended rules
- `eslint-plugin-react-hooks` (enforces Rules of Hooks)
- `eslint-plugin-react-refresh` (prevents HMR breakage)

### Prettier

```bash
npm run format        # Format all source files
npm run format:check  # CI-safe check (no writes)
```

Prettier is also integrated with ESLint via `eslint-config-prettier` to prevent rule conflicts.

---

## 🪝 Git Hooks

[Husky](https://typicode.github.io/husky/) is configured to run **lint-staged** on every `git commit`. This automatically lints and formats only the files staged for the commit — keeping CI fast and code consistent.

**On commit, staged `*.js` / `*.jsx` files are automatically:**
1. Fixed by ESLint (`--fix`)
2. Formatted by Prettier (`--write`)

> **Note:** Hooks are installed automatically via the `prepare` npm lifecycle script when you run `npm install`.

---

## 🤝 Contributing

Before contributing, please read:

- [ARCHITECTURE.md](./ARCHITECTURE.md) — Understand the high-level design
- [PROTOCOL.md](./PROTOCOL.md) — Follow the coding conventions and feature rules

### Workflow

```bash
# 1. Create a feature branch
git checkout -b feat/your-feature-name

# 2. Make your changes, write / update tests

# 3. Ensure quality gates pass
npm run lint
npm run format:check
npm run test

# 4. Commit (hooks will auto-lint & format staged files)
git commit -m "feat: describe your change"

# 5. Open a Pull Request
```

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](./LICENSE) file for full terms.

---

<div align="center">
  <sub>Built with ❤️ using React, Vite, and modern web tooling.</sub>
</div>
