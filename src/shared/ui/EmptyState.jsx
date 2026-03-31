import React from "react";
import { Box, Typography } from "@mui/material";

const EmptyState = ({ message }) => (
  <Box className="flex items-center justify-center py-10">
    <Typography variant="body1" color="text.secondary">
      {message || "Nothing to show yet."}
    </Typography>
  </Box>
);

export default EmptyState;
