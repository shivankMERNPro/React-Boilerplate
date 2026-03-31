import { lazy } from "react";

const Home = lazy(() => import("../pages/Home"));
const Login = lazy(() => import("../pages/Login"));

const publicRoutes = [
  { path: "/", element: <Home />, meta: { public: true } },
  { path: "/login", element: <Login />, meta: { public: true } },
];

export default publicRoutes;
