import { createSlice } from "@reduxjs/toolkit";

const loadingSlice = createSlice({
  name: "loading",
  initialState: {
    // Global in-flight counter to avoid duplicate overlays.
    inFlightCount: 0,
  },
  reducers: {
    startGlobalLoading(state) {
      state.inFlightCount += 1;
    },
    doneGlobalLoading(state) {
      state.inFlightCount = Math.max(0, state.inFlightCount - 1);
    },
    resetGlobalLoading(state) {
      state.inFlightCount = 0;
    },
  },
});

export const { startGlobalLoading, doneGlobalLoading, resetGlobalLoading } =
  loadingSlice.actions;

export const selectIsGlobalLoading = (rootState) =>
  rootState.loading?.inFlightCount > 0;

export default loadingSlice.reducer;
