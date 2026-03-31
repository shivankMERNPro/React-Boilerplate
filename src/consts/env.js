import { z } from "zod";

const envSchema = z.object({
  viteEncryptionKey: z.string().min(1, "VITE_ENCRYPTION_KEY is required"),
  mode: z.enum(["development", "production", "test"]).default("development"),
  apiBaseUrl: z.string().url("VITE_API_BASE_URL must be a valid URL"),
});

const parsedEnv = envSchema.safeParse({
  viteEncryptionKey: import.meta.env.VITE_ENCRYPTION_KEY ?? "",
  mode: import.meta.env.MODE ?? "development",
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000",
});

if (!parsedEnv.success) {
  console.error("❌ Invalid environment variables:", parsedEnv.error.format());
  throw new Error("Invalid environment variables");
}

const env = parsedEnv.data;
export default env;
