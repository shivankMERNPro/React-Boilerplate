import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import { selectTheme } from "../../features/slices/themeSlice";

const MuiAppThemeProvider = ({ children }) => {
  const themeState = useSelector(selectTheme);

  const theme = useMemo(() => {
    const mode = themeState?.mode === "dark" ? "dark" : "light";
    return createTheme({
      palette: {
        mode,
      },
    });
  }, [themeState?.mode]);

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default MuiAppThemeProvider;
