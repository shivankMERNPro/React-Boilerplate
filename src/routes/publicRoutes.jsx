import { lazy } from "react";

const Home = lazy(() => import("../pages/home/HomePage"));
const AuthPage = lazy(() => import("../pages/auth/AuthPage"));

// ─────────────────────────────────────────────
// Public Routes — accessible without auth
// ─────────────────────────────────────────────
const publicRoutes = [
  { path: "/", element: <Home />, meta: { public: true } },
  { path: "/auth", element: <AuthPage />, meta: { public: true } },
  // Keep /login as alias for backward compat
  { path: "/login", element: <AuthPage />, meta: { public: true } },
];

export default publicRoutes;
