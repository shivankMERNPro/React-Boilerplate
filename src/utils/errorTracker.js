/**
 * Centralized Error Tracking System
 * -----------------------------------------
 * Captures UI errors, API errors, and unhandled exceptions.
 * In a real-world app, replace the `console.error` with a call to
 * Sentry, Datadog, LogRocket, or another monitoring service.
 */

import env from "../consts/env";

export const errorTracker = {
  initialize: () => {
    if (env.mode === "production") {
      // e.g. Sentry.init({ dsn: "..." })
      console.log("Centralized error tracking initialized.");
    }
  },

  logUIError: (error, errorInfo) => {
    if (env.mode === "production") {
      // Send to monitoring (e.g., Sentry.captureException(error, { extra: errorInfo }))
      console.error("[PROD - UI ERROR]", error, errorInfo);
    } else {
      console.error("[DEV - UI ERROR]", error, errorInfo);
    }
  },

  logAPIError: (endpoint, errorData) => {
    if (env.mode === "production") {
      // Send API failure metrics
      console.error(`[PROD - API ERROR] at ${endpoint}`, errorData);
    } else {
      console.error(`[DEV - API ERROR] at ${endpoint}`, errorData);
    }
  },

  captureException: (error, context = {}) => {
    if (env.mode === "production") {
      // e.g., Sentry.captureException(error)
      console.error("[PROD - EXCEPTION]", error, context);
    } else {
      console.error("[DEV - EXCEPTION]", error, context);
    }
  },
};
