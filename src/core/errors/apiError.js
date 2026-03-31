import axios from "axios";
import { t } from "../../i18n";

export const normalizeApiError = (error) => {
  // RTK Query / fetchBaseQuery often returns objects like:
  // { error: { status: number, data: any } }
  // but axios errors look like { response: { status, data } }
  if (!error) {
    return {
      code: "UNKNOWN_ERROR",
      status: "UNKNOWN",
      userMessage: t("errors.generic"),
      details: null,
    };
  }

  // Axios network error: no response.
  if (axios.isAxiosError(error) && !error.response) {
    return {
      code: "NETWORK_ERROR",
      status: 0,
      userMessage: t("errors.network"),
      details: error.message,
    };
  }

  const status = error?.status ?? error?.response?.status ?? "UNKNOWN";
  const data = error?.data ?? error?.response?.data ?? null;

  if (status === 401) {
    return {
      code: "UNAUTHORIZED",
      status,
      userMessage: t("errors.unauthorized"),
      details: data,
    };
  }

  if (status === 0) {
    return {
      code: "NETWORK_ERROR",
      status,
      userMessage: t("errors.network"),
      details: data,
    };
  }

  if (status === 500) {
    return {
      code: "SERVER_ERROR",
      status,
      userMessage: t("errors.server"),
      details: data,
    };
  }

  return {
    code: "API_ERROR",
    status,
    userMessage: data?.message || t("errors.apiError"),
    details: data,
  };
};
