import { createTheme } from "@mui/material/styles";
import { colors } from "./colors";
import { typography } from "./typography";
import { spacing } from "./spacing";
import { shadows } from "./shadows";
import { breakpoints } from "./breakpoints";

// CSS Variables Bridge
export const getThemeCssVariables = (mode) => {
  const palette = colors[mode];
  return {
    "--color-primary": palette.primary.main,
    "--color-secondary": palette.secondary.main,
    "--color-bg": palette.background.default,
    "--color-surface": palette.background.paper,
    "--color-text-primary": palette.text.primary,
    "--color-text-secondary": palette.text.secondary,
    "--color-border": palette.border.main,
  };
};

export const createAppTheme = (mode = "light") => {
  const palette = {
    mode,
    ...colors[mode],
    common: colors.common,
  };

  return createTheme({
    palette,
    typography,
    spacing: spacing.unit,
    shadows: mode === "light" ? shadows.light : shadows.dark,
    breakpoints,
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: (theme) => ({
          body: {
            backgroundColor: theme.palette.background.default,
            color: theme.palette.text.primary,
            transition: "background-color 0.3s ease, color 0.3s ease",
          },
        }),
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
          variant: "contained",
        },
        styleOverrides: {
          root: {
            borderRadius: 12,
            textTransform: "none",
            fontWeight: 600,
            padding: "10px 24px",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 24,
            backgroundImage: "none",
            border: `1px solid ${palette.border.main}`,
            backgroundColor: palette.background.paper,
            boxShadow: mode === "light" ? "0 4px 6px -1px rgb(0 0 0 / 0.05)" : "none",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            color: palette.text.primary,
          },
        },
      },
    },
  });
};

export { colors, typography, spacing, shadows, breakpoints };
