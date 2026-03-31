import { lazy } from "react";

const Dashboard = lazy(
  () => import("../features/dashboard/pages/DashboardPage"),
);

const privateRoutes = [
  { path: "/dashboard", element: <Dashboard />, meta: { roles: ["user"] } },
];

export default privateRoutes;
