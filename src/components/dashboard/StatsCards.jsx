import React, { useMemo } from "react";
import { Card, CardContent, Typography, Grid } from "@mui/material";

const StatsCards = ({ posts, btc }) => {
  const stats = useMemo(() => {
    const postCount = posts?.length || 0;
    const uniqueUsers = new Set((posts || []).map((p) => p.userId)).size;
    const btcUsd = btc?.bpi?.USD?.rate_float ?? 0;

    return [
      { label: "Total Posts", value: postCount },
      { label: "Unique Users", value: uniqueUsers },
      {
        label: "BTC Price (USD)",
        value: btcUsd.toLocaleString(undefined, {
          maximumFractionDigits: 2,
        }),
      },
    ];
  }, [posts, btc]);

  return (
    <Grid container spacing={2}>
      {stats.map((s) => (
        <Grid item xs={12} sm={4} key={s.label}>
          <Card>
            <CardContent>
              <Typography variant="body2" color="text.secondary">
                {s.label}
              </Typography>
              <Typography variant="h5">{s.value}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default StatsCards;
