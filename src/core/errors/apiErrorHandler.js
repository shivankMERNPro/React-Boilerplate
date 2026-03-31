import { toast } from "react-toastify";

export const showApiErrorToast = (normalizedError) => {
  const message =
    normalizedError?.userMessage || "Something went wrong. Please try again.";

  // Avoid double-toasting for same request.
  // Callers can set `meta: { suppressToast: true }` if needed later.
  toast.error(message);
};
