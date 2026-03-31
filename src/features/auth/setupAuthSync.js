import { logoutUser } from "../slices/userSlice";
import { secureStorage } from "../../utils/security";

/**
 * Setup Multi-Tab Auth Synchronization
 * -----------------------------------------
 * Listens to storage events to detect logouts from other tabs.
 * Real-world production apps should log users out immediately
 * across all active tabs for security compliance.
 */
export const setupAuthSync = (store) => {
  window.addEventListener("storage", (event) => {
    // secureStorage might use localStorage under the hood.
    // If "authToken" was removed in another tab, log out here too.
    if (event.key === "authToken" && !event.newValue) {
      console.log("Logout detected from another tab. Syncing state...");
      store.dispatch(logoutUser());
    }

    // For plain localStorage dummy token:
    if (event.key === "token" && !event.newValue) {
      console.log("Dummy token removed in another tab. Syncing state...");
      store.dispatch(logoutUser());
    }
  });
};
