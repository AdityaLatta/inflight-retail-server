import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { getEnv } from "./config/index.js";
import { requestTimeout } from "./middlewares/requestTimeout.js";
import { errorHandler } from "./middlewares/errorHandler.js";

import { AuthModule } from "./modules/auth/auth.module.js";

export function createApp() {
  const app = express();
  const env = getEnv();

  // ---- Request timeout ----
  app.use(requestTimeout);

  // ---- Core middleware ----
  app.use(helmet());

  // CORS origins
  const corsOrigins =
    env.NODE_ENV === "production"
      ? env.CORS_ORIGINS || [env.FRONTEND_URL]
      : true;

  app.use(
    cors({
      origin: corsOrigins,
      credentials: true,
    }),
  );

  app.use(cookieParser());
  app.use(express.json({ limit: "50kb", strict: false }));

  app.get("/health", async (req, res) => {
    res.status(200).json({
      message: "Server is running",
    });
  });

  // ---- Modules / Routes ----
  const authModule = AuthModule.init();
  app.use("/api/v1/auth", authModule.router);

  // ---- 404 ----
  app.use((req, res) => {
    res.status(404).json({
      error: "Not Found",
      code: 404,
    });
  });

  // ---- Error handler (last) ----
  app.use(errorHandler);

  return { app };
}
