import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQueryWithInterceptor } from "../baseQuery";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithInterceptor,
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      extraOptions: { showGlobalLoading: false },
    }),
    logout: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      extraOptions: { showGlobalLoading: false },
    }),
  }),
});

export const authApiReducer = authApi.reducer;
export const authApiMiddleware = authApi.middleware;
export const authApiReducerPath = authApi.reducerPath;

export const { useLoginMutation, useLogoutMutation } = authApi;
