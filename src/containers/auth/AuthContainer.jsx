import { useState, useEffect } from "react";
import { useSearchParams, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../../features/auth/useAuth";
import { selectIsAuthenticated } from "../../features/slices/userSlice";
import AuthComponent from "../../components/auth/AuthComponent";

// ─────────────────────────────────────────────
// Auth Container — Logic for Auth
// ─────────────────────────────────────────────
export default function AuthContainer() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") === "signup" ? "signup" : "signin";
  const [tab, setTab] = useState(initialTab);
  const { signIn, signUp } = useAuth();

  // Keep tab in sync with URL query param
  useEffect(() => {
    setTab(searchParams.get("tab") === "signup" ? "signup" : "signin");
  }, [searchParams]);

  // If already logged in, redirect to profile
  if (isAuthenticated) return <Navigate to="/profile" replace />;

  return (
    <AuthComponent
      tab={tab}
      setTab={setTab}
      signIn={signIn}
      signUp={signUp}
    />
  );
}
