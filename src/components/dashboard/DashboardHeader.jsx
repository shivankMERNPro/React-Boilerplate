import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Refresh as RefreshIcon } from "@mui/icons-material";

const DashboardHeader = () => {
  return (
    <Box className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <Typography
          variant="h4"
          className="font-bold tracking-tight mb-1"
        >
          Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time overview of your application metrics.
        </Typography>
      </div>
      <Button
        startIcon={<RefreshIcon />}
        className="rounded-xl font-semibold"
      >
        Sync Data
      </Button>
    </Box>
  );
};

export default DashboardHeader;
