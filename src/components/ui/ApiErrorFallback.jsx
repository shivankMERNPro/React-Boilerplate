import React from "react";
import Button from "./Button";

export default function ApiErrorFallback({ 
  error, 
  resetErrorBoundary,
  message = "We encountered an unexpected error."
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-red-200 bg-red-50 p-8 text-center">
      <div className="mb-4 rounded-full bg-red-100 p-3 text-red-600">
        <svg
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h3 className="mb-2 text-lg font-bold text-red-800">Oops, something went wrong</h3>
      <p className="mb-6 text-sm text-red-600">
        {error?.message || message}
      </p>
      {resetErrorBoundary && (
        <Button onClick={resetErrorBoundary} variant="danger">
          Try Again
        </Button>
      )}
    </div>
  );
}
