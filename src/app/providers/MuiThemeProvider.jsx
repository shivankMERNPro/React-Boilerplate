import React, { useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { selectTheme, setThemeMode } from "../../features/slices/themeSlice";
import { createAppTheme, getThemeCssVariables } from "../../theme";

const MuiAppThemeProvider = ({ children }) => {
  const dispatch = useDispatch();
  const themeState = useSelector(selectTheme);
  const mode = themeState?.mode || "dark"; // Default to dark for premium feel

  // Auto-detect system preference if no preference is saved
  useEffect(() => {
    if (!themeState?.mode) {
      const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
      dispatch(setThemeMode(systemPreference));
    }
  }, [themeState?.mode, dispatch]);

  const theme = useMemo(() => {
    return createAppTheme(mode);
  }, [mode]);

  // Sync Tailwind & CSS Variables Bridge
  useEffect(() => {
    const root = window.document.documentElement;
    const vars = getThemeCssVariables(mode);

    // Update individual CSS variables
    Object.entries(vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    // Toggle .dark class for Tailwind
    if (mode === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
    
    console.log(`[Theme] Current mode: ${mode}`);
  }, [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default MuiAppThemeProvider;
