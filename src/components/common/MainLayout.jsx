import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import LoaderPage from "../../pages/common/LoaderPage";

// ─────────────────────────────────────────────
// Main Layout — handles global header and spacing
// ─────────────────────────────────────────────
export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <Header />

      {/* 
        main wrapper offsets the fixed header (64px) 
        + adds 32px gap globally = pt-24 
      */}
      <main className="pt-24 pb-12 flex flex-col">
        <Suspense fallback={<LoaderPage />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
