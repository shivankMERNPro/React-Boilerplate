import { useEffect, useRef, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

import {
  selectIsAuthenticated,
  selectUserPermissions,
  selectUserRoles,
} from "../features/slices/userSlice";
import { isFeatureEnabled } from "../core/config/featureFlags";

const AccessGuard = ({ children, meta }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [redirect, setRedirect] = useState(null);
  const prevValidRoute = useRef("/");

  const isAuthenticatedFromStore = useSelector(selectIsAuthenticated);
  const userRoles = useSelector(selectUserRoles);
  const userPermissions = useSelector(selectUserPermissions);

  // Backwards compatibility: if older code still passes props, prefer them.
  const isAuthenticated = meta?.isAuthenticated ?? isAuthenticatedFromStore;
  const role = meta?.role ?? userRoles[0];

  // ------------------------------------------------------------
  // 1️. Validate access control (auth + role + public logic)
  // ------------------------------------------------------------
  useEffect(() => {
    const { public: isPublic, roles = [], flags = [] } = meta || {};

    if (isPublic && isAuthenticated) {
      toast.info("You are already logged in.");
      setRedirect("/");
      return;
    }

    if (flags.length > 0) {
      const hasAllFlags = flags.every((flagKey) => isFeatureEnabled(flagKey));
      if (!hasAllFlags) {
        toast.warning("This feature is not available.");
        setRedirect("/");
        return;
      }
    }

    if (roles.length > 0 && !isAuthenticated) {
      toast.error("You must be logged in to access this page!");
      setRedirect("/login");
      return;
    }

    const hasRoleAccess =
      roles.length === 0 ||
      roles.some((requiredRole) => userRoles.includes(requiredRole));

    if (!hasRoleAccess) {
      toast.warning("You don’t have permission to access this page.");
      setRedirect("/");
      return;
    }

    const requiredPermissions = meta?.permissions || [];
    const hasPermissionAccess =
      requiredPermissions.length === 0 ||
      requiredPermissions.some((p) => userPermissions.includes(p));

    if (!hasPermissionAccess) {
      toast.warning("You don’t have permission to access this page.");
      setRedirect("/");
      return;
    }

    prevValidRoute.current = currentPath;
  }, [currentPath, meta, isAuthenticated, userRoles, userPermissions, role]);

  // ------------------------------------------------------------
  // 3. Redirect if access invalid
  // ------------------------------------------------------------
  if (redirect && redirect !== currentPath) {
    return <Navigate to={redirect} replace />;
  }

  return children;
};

export default AccessGuard;
