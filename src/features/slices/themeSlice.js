import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mode: "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setThemeMode(state, action) {
      state.mode = action.payload === "dark" ? "dark" : "light";
    },
  },
});

export const { setThemeMode } = themeSlice.actions;
export const selectTheme = (rootState) => rootState.theme;
export default themeSlice.reducer;
