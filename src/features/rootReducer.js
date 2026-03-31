import { combineReducers } from "@reduxjs/toolkit";
import persistors from "./persistors";
import loadingReducer from "../core/loading/loadingSlice";

import { authApiReducer, authApiReducerPath } from "./apiSlices/authApis";
import {
  dashboardApiReducer,
  dashboardApiReducerPath,
} from "./apiSlices/dashboardApis";

// ----------------------------------------------------
//  Combine all reducers into one root reducer
//     - Include persisted slices
//     - Include RTK Query slices (usually not persisted)
// ----------------------------------------------------
const rootReducer = combineReducers({
  ...persistors,
  loading: loadingReducer,
  [authApiReducerPath]: authApiReducer,
  [dashboardApiReducerPath]: dashboardApiReducer,
});

export default rootReducer;
