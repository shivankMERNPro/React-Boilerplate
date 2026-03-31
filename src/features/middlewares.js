import { authApiMiddleware } from "./api/authApis";
import { dashboardApiMiddleware } from "./api/dashboardApis";

const middlewares = (getDefaultMiddleware) =>
  getDefaultMiddleware({
    serializableCheck: false, // Disable for RTK Query cache + redux-persist
  }).concat(authApiMiddleware, dashboardApiMiddleware);

export default middlewares;
