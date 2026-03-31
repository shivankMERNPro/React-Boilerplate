import React from "react";
import { Button as MuiButton, CircularProgress } from "@mui/material";

/**
 * Reusable button with consistent loading behavior.
 */
export default function Button({
  isLoading = false,
  children,
  disabled,
  startIcon,
  ...props
}) {
  return (
    <MuiButton
      disabled={disabled || isLoading}
      startIcon={isLoading ? <CircularProgress size={18} /> : startIcon}
      {...props}
    >
      {children}
    </MuiButton>
  );
}
