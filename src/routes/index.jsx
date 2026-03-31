import { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";

import publicRoutes from "./publicRoutes";
import privateRoutes from "./privateRoutes";
import protectedRoutes from "./protectedRoutes";
import MainLayout from "../components/common/MainLayout";
import NotFoundPage from "../pages/errors/NotFoundPage";

// ─────────────────────────────────────────────
// ParentRoute — root router with Header layout
// ─────────────────────────────────────────────
export default function ParentRoute() {
  const allRoutes = [...publicRoutes, ...privateRoutes, ...protectedRoutes];

  // A simple fallback for Suspense during route lazy loading
  const SuspenseFallback = () => (
    <div className="flex h-screen items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
    </div>
  );

  return (
    <BrowserRouter>
      <Suspense fallback={<SuspenseFallback />}>
        <Routes>
          <Route element={<MainLayout />}>
            {allRoutes.map(({ path, element }, i) => (
              <Route key={i} path={path} element={element} />
            ))}

            {/* Fallback for unknown paths */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
