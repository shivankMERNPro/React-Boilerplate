import { describe, it, expect } from "vitest";

import { normalizeApiError } from "../core/errors/apiError";
import { t } from "../i18n";

describe("normalizeApiError", () => {
  it("normalizes 401 errors", () => {
    const normalized = normalizeApiError({ status: 401, data: {} });
    expect(normalized.code).toBe("UNAUTHORIZED");
    expect(normalized.userMessage).toBe(t("errors.unauthorized"));
  });

  it("normalizes 500 errors", () => {
    const normalized = normalizeApiError({ status: 500, data: {} });
    expect(normalized.code).toBe("SERVER_ERROR");
    expect(normalized.userMessage).toBe(t("errors.server"));
  });

  it("normalizes network errors (axios style)", () => {
    const normalized = normalizeApiError({
      isAxiosError: true,
      message: "ECONNRESET",
      response: undefined,
    });
    expect(normalized.code).toBe("NETWORK_ERROR");
    expect(normalized.userMessage).toBe(t("errors.network"));
  });
});
