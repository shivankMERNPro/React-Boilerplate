import React from "react";
import { Outlet } from "react-router-dom";

import Header from "../shared/ui/Header";

const AppShell = () => {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppShell;
