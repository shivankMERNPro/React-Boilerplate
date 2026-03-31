import React from "react";
import "../../assets/styles/errorComponentStyles/errorFallback.css";

const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div className="error-fallback-container">
      <div className="error-fallback-content">
        <div className="error-icon">⚠️</div>
        <h1 className="error-title">Something went wrong.</h1>

        <di className="error-message-container">
          <p className="error-message">
            {error?.message ||
              "An unexpected error occurred. Please try refreshing the page."}
          </p>
          <button className="error-button" onClick={resetErrorBoundary}>
            Refresh Page
          </button>
        </di>
      </div>
    </div>
  );
};

export default ErrorFallback;
