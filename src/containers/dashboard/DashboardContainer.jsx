import React from "react";
import { useQuery } from "@tanstack/react-query";

import Loader from "../../components/common/Loader";
import EmptyState from "../../shared/ui/EmptyState";
import DashboardComponent from "../../components/dashboard/DashboardComponent";
import { fetchPosts, fetchBitcoinPrice } from "../../features/dashboard/api/statsApi";

const DashboardContainer = () => {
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

  return <DashboardComponent posts={posts} btc={btc} />;
};

export default DashboardContainer;
