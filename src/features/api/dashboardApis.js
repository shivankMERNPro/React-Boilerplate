import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithInterceptor } from "../baseQuery";

export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  baseQuery: baseQueryWithInterceptor,

  endpoints: (builder) => ({
    getDashboardData: builder.query({
      query: () => "/dashboard",
      extraOptions: { showGlobalLoading: false },
    }),
  }),
});

export const dashboardApiReducer = dashboardApi.reducer;
export const dashboardApiMiddleware = dashboardApi.middleware;
export const dashboardApiReducerPath = dashboardApi.reducerPath;

export const { useGetDashboardDataQuery } = dashboardApi;
