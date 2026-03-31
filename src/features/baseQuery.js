import { jwtDecode } from "jwt-decode";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { apiLogger } from "../utils/logger";
import { secureStorage } from "../utils/security";
import {
  startGlobalLoading,
  doneGlobalLoading,
} from "../core/loading/loadingSlice";
import { normalizeApiError } from "../core/errors/apiError";
import { showApiErrorToast } from "../core/errors/apiErrorHandler";
import { logoutUser, setUserProfile } from "./slices/userSlice";

//----------------------------------------------
// Utility: Check if access token is expired
//----------------------------------------------
const isTokenExpired = (token) => {
  try {
    const decoded = jwtDecode(token);
    const now = Math.floor(Date.now() / 1000);
    return decoded.exp < now;
  } catch {
    return true; // Token invalid or corrupted
  }
};

//----------------------------------------------
// Base configuration for all API calls
//----------------------------------------------
const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
  credentials: "include", // Note: --> Include cookies (for refresh token)
  prepareHeaders: (headers) => {
    const token = secureStorage.get("authToken");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    headers.set("Accept", "application/json");
    headers.set("X-App-Version", "1.0.0");
    return headers;
  },
});

//----------------------------------------------
// Custom RTK Query Base with:
// 1. Login Token Handling
// 2. Access Token Expiry Validation
// 3. Token Refresh Flow
// 4. Centralized Error Normalization + Toast
//----------------------------------------------
export const baseQueryWithInterceptor = async (args, api, extraOptions) => {
  const shouldShowGlobalLoading = extraOptions?.showGlobalLoading !== false;
  if (shouldShowGlobalLoading) api.dispatch(startGlobalLoading());
  try {
    //---------------------------------------------
    // STEP 1: Log Request
    //---------------------------------------------
    apiLogger("Request", args);

    const isLoginRequest =
      typeof args.url === "string" && args.url.includes("/auth/login");

    //---------------------------------------------
    // STEP 2: Validate Access Token Expiry
    //---------------------------------------------
    let accessToken = secureStorage.get("authToken");

    if (accessToken && isTokenExpired(accessToken)) {
      apiLogger("Access token expired, attempting refresh...");

      //----------------------------------------------------------------------
      // Try to refresh access token using refresh token (stored in cookie)
      //----------------------------------------------------------------------
      const refreshResponse = await baseQuery(
        {
          url: "/auth/refresh-token",
          method: "POST",
        },
        api,
        extraOptions,
      );

      if (refreshResponse?.data?.token) {
        //--------------------------------
        // New access token received
        //--------------------------------
        accessToken = refreshResponse.data.token;
        secureStorage.set("authToken", accessToken);
        apiLogger("Access token refreshed successfully");
      } else {
        //----------------------------------
        // Refresh token invalid or expired
        //----------------------------------
        apiLogger("Refresh token invalid or expired");
        secureStorage.clear();

        api.dispatch(logoutUser());

        const normalized = normalizeApiError({
          response: { status: 401, data: "Session expired" },
        });
        showApiErrorToast(normalized);
        return { error: normalized };
      }
    }

    //---------------------------------------------
    // STEP 3: Make API Request
    //---------------------------------------------
    let result = await baseQuery(args, api, extraOptions);

    //---------------------------------------------
    // STEP 5: Handle API Errors (and login response)
    //---------------------------------------------
    if (result?.error) {
      apiLogger("API Error", result.error);

      const normalized = normalizeApiError(result.error);

      // If unauthorized, clear tokens and update auth state.
      if (normalized?.code === "UNAUTHORIZED") {
        secureStorage.clear();
        api.dispatch(logoutUser());
      }

      if (!extraOptions?.suppressToast) {
        showApiErrorToast(normalized);
      }

      return { error: normalized };
    } else if (result?.data && isLoginRequest) {
      //--------------------------------------------------
      // Login response: store token + update user/auth state
      //--------------------------------------------------
      const { accessToken, ...userData } = result.data;

      if (accessToken) {
        secureStorage.set("authToken", accessToken);
      }

      // Store user profile in Redux (for RBAC & protected UI later)
      api.dispatch(setUserProfile(userData));

      // Strip tokens before returning to UI hooks.
      result.data = userData;
    }

    //---------------------------------------------
    // STEP 6: Return Response
    //---------------------------------------------
    return result;
  } catch (err) {
    // ----------------------------
    // STEP 7: Global Exception Handling
    //---------------------------------------------
    apiLogger("Unexpected Error", err);
    const normalized = normalizeApiError(err);
    if (!extraOptions?.suppressToast) showApiErrorToast(normalized);
    return { error: normalized };
  } finally {
    if (shouldShowGlobalLoading) api.dispatch(doneGlobalLoading());
  }
};
