import React from "react";
import { Grid, Paper, Typography } from "@mui/material";

import StatsCards from "./StatsCards";
import PostsTable from "./PostsTable";
import PriceChart from "./PriceChart";

const DashboardComponent = ({ posts, btc }) => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h4">Dashboard</Typography>
      </Grid>

      <Grid item xs={12}>
        <StatsCards posts={posts} btc={btc} />
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper className="p-4">
          <Typography variant="h6" gutterBottom>
            Bitcoin Price by Currency
          </Typography>
          <PriceChart btc={btc} />
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper className="p-4">
          <Typography variant="h6" gutterBottom>
            Recent Posts
          </Typography>
          <PostsTable posts={posts.slice(0, 10)} />
        </Paper>
      </Grid>
    </Grid>
  );
};

export default DashboardComponent;
