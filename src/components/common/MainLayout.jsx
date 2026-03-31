import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import LoaderPage from "../../pages/common/LoaderPage";

// ─────────────────────────────────────────────
// Main Layout — handles global header and spacing
// ─────────────────────────────────────────────
export default function MainLayout() {
  return (
    <>
      <Header />

      {/* 
        main wrapper offsets the fixed header (64px) 
        + adds 32px gap globally = pt-24 
      */}
      <main className="pt-24 min-h-screen bg-[#0c111f] flex flex-col">
        <Suspense fallback={<LoaderPage />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}
