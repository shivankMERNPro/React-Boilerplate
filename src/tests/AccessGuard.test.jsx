import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

let mockRootState = null;

vi.mock("react-redux", () => ({
  useSelector: (selector) => selector(mockRootState),
  useDispatch: () => vi.fn(),
}));

vi.mock("react-toastify", () => ({
  toast: {
    info: vi.fn(),
    error: vi.fn(),
    warning: vi.fn(),
  },
}));

import AccessGuard from "../utils/AccessGuard";

describe("AccessGuard", () => {
  beforeEach(() => {
    mockRootState = {
      user: {
        isLoggedIn: false,
        roles: [],
        permissions: [],
        profile: null,
        preferences: {},
      },
    };
  });

  it("redirects unauthenticated users to /login for protected routes", async () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route
            path="/dashboard"
            element={
              <AccessGuard meta={{ roles: ["user"] }}>
                <div>Protected</div>
              </AccessGuard>
            }
          />
          <Route path="/login" element={<div>Login</div>} />
          <Route path="/" element={<div>Home</div>} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("Login")).toBeInTheDocument();
    });
  });

  it("redirects authenticated users away from public routes", async () => {
    mockRootState.user.isLoggedIn = true;
    render(
      <MemoryRouter initialEntries={["/public"]}>
        <Routes>
          <Route
            path="/public"
            element={
              <AccessGuard meta={{ public: true }}>
                <div>Public</div>
              </AccessGuard>
            }
          />
          <Route path="/" element={<div>Home</div>} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.queryByText("Public")).not.toBeInTheDocument();
    });
  });
});
