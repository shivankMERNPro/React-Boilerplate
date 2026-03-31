import React from "react";
import { useSelector } from "react-redux";

import Loader from "../../components/commonComponents/Loader";
import { selectIsGlobalLoading } from "./loadingSlice";

const GlobalLoadingOverlay = () => {
  const isLoading = useSelector(selectIsGlobalLoading);

  if (!isLoading) return null;

  // Note: your existing `Loader` already renders an overlay.
  return <Loader message="Loading..." />;
};

export default GlobalLoadingOverlay;
