import { useMemo } from "react";
import { useSelector } from "react-redux";

import { selectIsGlobalLoading } from "../../core/loading/loadingSlice";

export default function useLoader() {
  const isGlobalLoading = useSelector(selectIsGlobalLoading);

  return useMemo(
    () => ({
      isLoading: isGlobalLoading,
    }),
    [isGlobalLoading],
  );
}
