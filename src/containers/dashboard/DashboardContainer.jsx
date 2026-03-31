import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Typography } from "@mui/material";

import Loader from "../../components/common/Loader";
import PageContainer from "../../components/common/PageContainer";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatsCards from "../../components/dashboard/StatsCards";
import PriceChart from "../../components/dashboard/PriceChart";
import PostsTable from "../../components/dashboard/PostsTable";
import { fetchPosts, fetchBitcoinPrice } from "../../features/dashboard/statsApi";

const DashboardContainer = () => {
  const {
    data: posts,
    isLoading: postsLoading,
  } = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });

  const {
    data: btc,
    isLoading: btcLoading,
  } = useQuery({ queryKey: ["btcPrice"], queryFn: fetchBitcoinPrice });

  if (postsLoading || btcLoading) {
    return <Loader message="Loading dashboard..." />;
  }

  return (
    <PageContainer>
      {/* First col: Heading */}
      <DashboardHeader />

      {/* Second col: All cards */}
      <StatsCards posts={posts} btc={btc} />

      {/* Third section: Chart and Posts Feed */}
      <div className="flex flex-col lg:flex-row gap-8 items-start mb-8">
        <div className="w-full lg:w-3/5 p-6 rounded-3xl bg-theme-surface border border-theme shadow-lg backdrop-blur-xl h-full">
          <Typography variant="h6" color="text.primary" className="font-semibold mb-6">
            Bitcoin Price by Currency
          </Typography>
          <PriceChart btc={btc} />
        </div>

        <div className="w-full lg:w-2/5 p-6 rounded-3xl bg-theme-surface border border-theme shadow-lg backdrop-blur-xl h-full">
          <Typography variant="h6" color="text.primary" className="font-semibold mb-6">
            Recent Activity
          </Typography>
          <PostsTable posts={posts} />
        </div>
      </div>
    </PageContainer>
  );
};

export default DashboardContainer;
