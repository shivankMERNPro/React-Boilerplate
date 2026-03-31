import { useCallback, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { jwtDecode } from "jwt-decode";

import { secureStorage } from "../../utils/security";
import {
  logoutUser,
  selectAuthState,
  selectIsAuthenticated,
} from "../../features/slices/userSlice";
import {
  useLoginMutation,
  useLogoutMutation,
} from "../../features/apiSlices/authApis";

export default function useAuth() {
  const dispatch = useDispatch();

  const authState = useSelector(selectAuthState);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const [loginRequest, { isLoading: isLoggingIn }] = useLoginMutation();
  const [logoutRequest, { isLoading: isLoggingOut }] = useLogoutMutation();

  useEffect(() => {
    // Auto-logout based on access token `exp`.
    // Note: refresh-token should be handled server-side via httpOnly cookies.
    if (!isAuthenticated) return;

    const token = secureStorage.get("authToken");
    if (!token) {
      dispatch(logoutUser());
      return;
    }

    let decoded;
    try {
      decoded = jwtDecode(token);
    } catch {
      dispatch(logoutUser());
      return;
    }

    const expMs = decoded?.exp ? decoded.exp * 1000 : 0;
    const delay = expMs - Date.now();
    if (delay <= 0) {
      dispatch(logoutUser());
      secureStorage.clear();
      return;
    }

    const t = setTimeout(() => {
      dispatch(logoutUser());
      secureStorage.clear();
    }, delay);

    return () => clearTimeout(t);
  }, [dispatch, isAuthenticated]);

  const login = useCallback(
    async (credentials) => {
      const res = await loginRequest(credentials).unwrap();
      // baseQuery handles token storage + dispatching setUserProfile
      return res;
    },
    [loginRequest],
  );

  const logout = useCallback(async () => {
    try {
      await logoutRequest().unwrap();
    } catch {
      // Even if logout endpoint fails, still clear local state.
    } finally {
      dispatch(logoutUser());
      secureStorage.clear();
    }
  }, [dispatch, logoutRequest]);

  return useMemo(
    () => ({
      isAuthenticated,
      profile: authState?.profile,
      preferences: authState?.preferences,
      roles: authState?.roles || [],
      permissions: authState?.permissions || [],
      isLoggingIn,
      isLoggingOut,
      login,
      logout,
    }),
    [authState, isAuthenticated, isLoggingIn, isLoggingOut, login, logout],
  );
}
