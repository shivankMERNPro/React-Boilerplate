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

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {allRoutes.map(({ path, element }, i) => (
            <Route key={i} path={path} element={element} />
          ))}

          {/* Fallback for unknown paths */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
