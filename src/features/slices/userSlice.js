import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: null,
  preferences: {},
  isLoggedIn: false,
  roles: [],
  permissions: [],
};

//----------------------------------------
// User Slice
//    - Handles login/logout
//    - Updates profile and preferences
//----------------------------------------
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserProfile(state, action) {
      state.profile = action.payload;
      state.isLoggedIn = true;

      const payload = action.payload || {};
      const user = payload?.user || payload;

      state.roles = user?.roles || (user?.role ? [user.role] : []);
      state.permissions = user?.permissions || [];
    },

    updateUserPreferences(state, action) {
      state.preferences = { ...state.preferences, ...action.payload };
    },

    logoutUser(state) {
      state.profile = null;
      state.preferences = {};
      state.isLoggedIn = false;
      state.roles = [];
      state.permissions = [];
    },
  },
});

//----------------------------------------
// Export actions to use in components
//----------------------------------------
export const { setUserProfile, updateUserPreferences, logoutUser } =
  userSlice.actions;

//-------------------------------------------------------------
// Export reducer for persisting or combining in rootReducer
//-------------------------------------------------------------
export const userSliceReduce = userSlice.reducer;

// -----------------------------
// Selectors (used by guards)
// -----------------------------
export const selectAuthState = (rootState) => rootState.user;
export const selectIsAuthenticated = (rootState) =>
  rootState.user?.isLoggedIn === true;
export const selectUserRoles = (rootState) => rootState.user?.roles || [];
export const selectUserPermissions = (rootState) =>
  rootState.user?.permissions || ["*"];
