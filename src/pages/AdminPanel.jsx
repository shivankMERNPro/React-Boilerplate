import { Box, Button, Typography } from "@mui/material";

import useAuth from "../shared/hooks/useAuth";

export default function AdminPanel() {
  const { logout, roles } = useAuth();

  return (
    <Box p={3}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Admin Panel
      </Typography>

      <Button variant="outlined" onClick={logout} sx={{ mb: 3 }}>
        Logout
      </Button>

      <Typography variant="body1" sx={{ mb: 1 }}>
        Your roles:
      </Typography>
      <pre style={{ overflow: "auto" }}>{JSON.stringify(roles, null, 2)}</pre>
    </Box>
  );
}
