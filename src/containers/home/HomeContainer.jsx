import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "../../features/slices/userSlice";
import HomeComponent from "../../components/home/HomeComponent";

// ─────────────────────────────────────────────
// Home Container — Connects logic to UI
// ─────────────────────────────────────────────
export default function HomeContainer() {
  const isAuthenticated = useSelector(selectIsAuthenticated);

  return <HomeComponent isAuthenticated={isAuthenticated} />;
}
