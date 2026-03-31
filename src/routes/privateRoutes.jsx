import { lazy } from "react";
import PrivateRoute from "../components/common/PrivateRoute";

const ProfilePage = lazy(() => import("../pages/profile/ProfilePage"));
const Dashboard = lazy(() => import("../pages/dashboard/DashboardPage"));

// ─────────────────────────────────────────────
// Private Routes — require authentication
// Wrapped in PrivateRoute guard
// ─────────────────────────────────────────────
const privateRoutes = [
  {
    path: "/profile",
    element: (
      <PrivateRoute>
        <ProfilePage />
      </PrivateRoute>
    ),
    meta: { requiresAuth: true },
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    ),
    meta: { requiresAuth: true },
  },
];

export default privateRoutes;
