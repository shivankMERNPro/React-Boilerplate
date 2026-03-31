import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "../../features/slices/userSlice";

// ─────────────────────────────────────────────
// PrivateRoute Guard
// Checks for Redux auth state + localStorage token
// If NOT authenticated → redirect to /auth
// ─────────────────────────────────────────────
export default function PrivateRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const hasToken = Boolean(localStorage.getItem("token"));

  // Must have BOTH Redux state and token
  if (!isAuthenticated || !hasToken) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}
