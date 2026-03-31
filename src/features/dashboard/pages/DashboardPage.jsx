import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Grid, Paper, Typography } from "@mui/material";

import Loader from "../../../components/commonComponents/Loader";
import EmptyState from "../../../shared/ui/EmptyState";
import StatsCards from "../components/StatsCards";
import PostsTable from "../components/PostsTable";
import PriceChart from "../components/PriceChart";
import { fetchPosts, fetchBitcoinPrice } from "../api/statsApi";

const DashboardPage = () => {
  const {
    data: posts,
    isLoading: postsLoading,
    isError: postsError,
  } = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });

  const {
    data: btc,
    isLoading: btcLoading,
    isError: btcError,
  } = useQuery({ queryKey: ["btcPrice"], queryFn: fetchBitcoinPrice });

  if (postsLoading || btcLoading) {
    return <Loader message="Loading dashboard..." />;
  }

  if (postsError || btcError || !posts || !btc) {
    return <EmptyState message="Unable to load dashboard data." />;
  }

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

export default DashboardPage;
