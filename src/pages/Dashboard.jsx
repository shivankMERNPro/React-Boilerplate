import { useMemo } from "react";
import { Box, Button, Typography } from "@mui/material";

import Loader from "../components/commonComponents/Loader";
import useAuth from "../shared/hooks/useAuth";
import { useGetDashboardDataQuery } from "../features/apiSlices/dashboardApis";

export default function Dashboard() {
  const { logout } = useAuth();
  const { data, isLoading } = useGetDashboardDataQuery();

  const display = useMemo(() => {
    if (!data) return null;
    // Your API might return different shapes; keep it tolerant.
    return data;
  }, [data]);

  if (isLoading) return <Loader message="Loading dashboard..." />;

  return (
    <Box p={3}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Dashboard
      </Typography>

      <Button variant="outlined" onClick={logout} sx={{ mb: 3 }}>
        Logout
      </Button>

      <Typography variant="h6" sx={{ mb: 1 }}>
        Data
      </Typography>
      <pre style={{ overflow: "auto" }}>{JSON.stringify(display, null, 2)}</pre>
    </Box>
  );
}
