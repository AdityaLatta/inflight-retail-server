import dotenv from "dotenv";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(8000),
  HOST_URL: z.string().url().optional(),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  JWT_SECRET: z
    .string()
    .min(32, "JWT_SECRET must be at least 32 characters for security"),
  FRONTEND_URL: z.string().url("FRONTEND_URL must be a valid URL"),
  // CORS origins (comma-separated in production, e.g. "https://app.com,https://admin.app.com")
  CORS_ORIGINS: z
    .string()
    .optional()
    .transform((v) => (v ? v.split(",").map((s) => s.trim()) : undefined)),
  REQUEST_TIMEOUT_MS: z.coerce.number().default(30000),
  // Graceful shutdown
  SHUTDOWN_TIMEOUT_MS: z.coerce.number().default(10000),
  // Account lockout
  LOGIN_MAX_ATTEMPTS: z.coerce.number().default(5),
  LOGIN_LOCKOUT_MINUTES: z.coerce.number().default(15),
  // Cookie settings
  COOKIE_SECURE: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
  COOKIE_DOMAIN: z.string().optional(),
});

let env;

export function loadEnv() {
  dotenv.config();

  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const errors = result.error.issues.map(
      (e) => `${e.path.join(".")}: ${e.message}`,
    );
    console.error("Invalid environment variables:", errors.join(", "));
    process.exit(1);
  }

  env = result.data;
  return env;
}

export function getEnv() {
  if (!env) {
    throw new Error("Environment not loaded. Call loadEnv() first.");
  }
  return env;
}
