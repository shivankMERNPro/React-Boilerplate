import { useAuth } from "../../features/auth/useAuth";
import { useSelector } from "react-redux";
import { selectAuthState } from "../../features/slices/userSlice";
import ProfileComponent from "../../components/profile/ProfileComponent";

// ─────────────────────────────────────────────
// Profile Container
// ─────────────────────────────────────────────
export default function ProfileContainer() {
  const { logout } = useAuth();
  const authState = useSelector(selectAuthState);
  const user = authState?.profile;

  return <ProfileComponent user={user} logout={logout} />;
}
