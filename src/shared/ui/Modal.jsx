import React from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button as MuiButton,
} from "@mui/material";

export default function Modal({ open, title, children, onClose, actions }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      {title ? <DialogTitle>{title}</DialogTitle> : null}
      <DialogContent>{children}</DialogContent>
      <DialogActions>
        {actions ? (
          actions
        ) : (
          <MuiButton onClick={onClose} variant="text">
            Close
          </MuiButton>
        )}
      </DialogActions>
    </Dialog>
  );
}
