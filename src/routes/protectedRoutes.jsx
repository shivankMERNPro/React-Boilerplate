import { lazy } from "react";

const AdminPanel = lazy(() => import("../pages/AdminPanel"));

const protectedRoutes = [
  { path: "/admin", element: <AdminPanel />, meta: { roles: ["admin"] } },
];

export default protectedRoutes;
