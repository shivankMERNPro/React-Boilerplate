import { authApiMiddleware } from "./apiSlices/authApis";
import { dashboardApiMiddleware } from "./apiSlices/dashboardApis";

const middlewares = (getDefaultMiddleware) =>
  getDefaultMiddleware({
    serializableCheck: false, // Disable for RTK Query cache + redux-persist
  }).concat(authApiMiddleware, dashboardApiMiddleware);

export default middlewares;
