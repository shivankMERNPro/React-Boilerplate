import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectIsAuthenticated, selectAuthState, logoutUser, setUserProfile } from "../slices/userSlice";
import { clearUserFromLocalStorage, saveUserToLocalStorage } from "./localStorageAuth";

// ─────────────────────────────────────────────
// useAuth — centralised auth hook
// ─────────────────────────────────────────────
export function useAuth() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const authState = useSelector(selectAuthState);

  // Sign-In: store dummy token + user payload
  const signIn = (credentials) => {
    const dummyUser = {
      id: "usr_001",
      name: "Shivank Singh",
      email: credentials.email,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent("Shivank Singh")}&background=4f46e5&color=fff&bold=true&size=128`,
      role: "user",
      roles: ["user"],
      joinedAt: new Date().toISOString(),
    };

    // Persist token + user
    localStorage.setItem("token", "dummy-auth-token");
    saveUserToLocalStorage(dummyUser);
    dispatch(setUserProfile(dummyUser));
    navigate("/profile", { replace: true });
  };

  // Sign-Up: same flow — create user & auto-login
  const signUp = (formData) => {
    const dummyUser = {
      id: "usr_" + Math.random().toString(36).slice(2, 8),
      name: formData.name,
      email: formData.email,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=7c3aed&color=fff&bold=true&size=128`,
      role: "user",
      roles: ["user"],
      joinedAt: new Date().toISOString(),
    };

    localStorage.setItem("token", "dummy-auth-token");
    saveUserToLocalStorage(dummyUser);
    dispatch(setUserProfile(dummyUser));
    navigate("/profile", { replace: true });
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    clearUserFromLocalStorage();
    dispatch(logoutUser());
    navigate("/auth", { replace: true });
  };

  return {
    isAuthenticated,
    user: authState?.profile,
    signIn,
    signUp,
    logout,
  };
}
