import { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import publicRoutes from "./publicRoutes";
import privateRoutes from "./privateRoutes";
import protectedRoutes from "./protectedRoutes";
import AccessGuard from "../utils/AccessGuard";
import LoaderPage from "../pages/commonPages/LoaderPage";
import NotFoundPage from "../pages/errorPages/NotFoundPage";

// ------------------------------------------------------------
// ParentRoute Component
// ------------------------------------------------------------
export default function ParentRoute() {
  const isAuthenticated = false;
  const role = "user";

  const allRoutes = [...publicRoutes, ...privateRoutes, ...protectedRoutes];

  // Get default route based on auth/role
  const getDefaultRoute = () => {
    if (!isAuthenticated) return publicRoutes[0]?.path || "/";
    if (role === "user") return privateRoutes[0]?.path || "/";
    return "/";
  };

  return (
    <BrowserRouter>
      <Suspense fallback={<LoaderPage />}>
        <Routes>
          {allRoutes.map(({ path, element, meta }, i) => (
            <Route
              key={i}
              path={path}
              element={<AccessGuard meta={meta}> {element}</AccessGuard>}
            />
          ))}

          {/* Fallback for unknown paths */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
