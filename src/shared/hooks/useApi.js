import { useCallback } from "react";

import useLoader from "./useLoader";

/**
 * Small helper for imperative API calls.
 * For server-state + caching, prefer RTK Query hooks.
 */
export default function useApi() {
  const { isLoading } = useLoader();

  const callApi = useCallback(async (fn) => {
    return await fn();
  }, []);

  return { isLoading, callApi };
}
