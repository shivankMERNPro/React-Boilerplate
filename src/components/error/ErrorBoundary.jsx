import React from "react";
import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";
import reloadWindow from "../../utils/reloadWindow";
import ErrorFallback from "./ErrorFallback";
import { errorTracker } from "../../utils/errorTracker";

/**
 * Functional ErrorBoundary
 * - Catches errors in child components
 * - Logs errors using centralized errorTracker
 * - Shows fallback UI
 * - Allows reset using reloadWindow
 */
const ErrorBoundary = ({ children }) => {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={reloadWindow}
      onError={(error, info) => {
        errorTracker.logUIError(error, info);
      }}
    >
      {children}
    </ReactErrorBoundary>
  );
};

export default ErrorBoundary;
