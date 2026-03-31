import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { IconButton, useTheme } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";

import { useAuth } from "../../features/auth/useAuth";
import { selectTheme, setThemeMode } from "../../features/slices/themeSlice";

// ─────────────────────────────────────────────
// Header / Navbar
// ─────────────────────────────────────────────
export default function Header() {
  const { isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const themeState = useSelector(selectTheme);
  const muiTheme = useTheme();
  
  const mode = themeState?.mode || "light";

  const toggleTheme = () => {
    dispatch(setThemeMode(mode === "light" ? "dark" : "light"));
  };

  const navLinks = [
    { label: "Home", to: "/" },
    ...(isAuthenticated ? [
      { label: "Dashboard", to: "/dashboard" },
      { label: "Profile", to: "/profile" }
    ] : []),
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-theme backdrop-blur-xl bg-theme-surface/80 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-[1400px]">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link
            to="/"
            id="nav-logo"
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/60 transition-shadow duration-300">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent tracking-tight">
              ReactPro
            </span>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                id={`nav-link-${label.toLowerCase()}`}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                    ? "text-indigo-600 bg-indigo-50 dark:text-white dark:bg-white/10"
                    : "text-gray-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* ── Actions ── */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Theme Toggle */}
            <IconButton onClick={toggleTheme} color="inherit" size="small">
              {mode === "dark" ? <Brightness7 fontSize="small" /> : <Brightness4 fontSize="small" />}
            </IconButton>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated ? (
                <button
                  id="btn-logout"
                  onClick={logout}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-red-600 border border-red-500/30 hover:bg-red-50 dark:text-red-400 dark:border-red-500/30 dark:hover:bg-red-500/10 transition-all duration-200"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/auth"
                    id="btn-signin"
                    className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-200"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/auth?tab=signup"
                    id="btn-signup"
                    className="px-4 py-2 rounded-lg text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-r dark:from-indigo-600 dark:to-violet-600 dark:hover:from-indigo-500 dark:hover:to-violet-500 shadow-lg shadow-indigo-500/20 transition-all duration-200"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* ── Mobile hamburger ── */}
            <button
              id="btn-mobile-menu"
              className="md:hidden p-2 rounded-lg text-gray-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-white/10 bg-white dark:bg-slate-900 px-6 py-4 space-y-2">
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive 
                  ? "text-indigo-600 bg-indigo-50 dark:text-white dark:bg-white/10" 
                  : "text-gray-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-gray-200 dark:border-white/10 flex flex-col gap-2">
            {isAuthenticated ? (
              <button
                onClick={() => { logout(); setMenuOpen(false); }}
                className="w-full px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 border border-red-500/30 hover:bg-red-50 dark:text-red-400 dark:border-red-500/30 dark:hover:bg-red-500/10 transition-all"
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/auth" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-all text-center">Sign In</Link>
                <Link to="/auth?tab=signup" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-bold text-white bg-indigo-600 dark:bg-gradient-to-r dark:from-indigo-600 dark:to-violet-600 text-center transition-all">Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
