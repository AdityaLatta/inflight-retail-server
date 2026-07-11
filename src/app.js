import express from "express";
import helmet from "helmet";
import cors from "cors";
import { getEnv } from "./config/index.js";
import { requestTimeout } from "./middlewares/requestTimeout.js";
import { apiLimiter } from "./middlewares/rateLimiter.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { AppError } from "./utils/AppError.js";
import { AppResponse } from "./utils/AppResponse.js";
import { ErrorCodes } from "./utils/errorCodes.js";

import { AuthModule } from "./modules/auth/auth.module.js";
import { FoodModule } from "./modules/food/food.module.js";
import { EntertainmentModule } from "./modules/entertainment/entertainment.module.js";
import { DutyFreeModule } from "./modules/dutyfree/dutyfree.module.js";
import { OrderModule } from "./modules/order/order.module.js";

export function createApp() {
  const app = express();
  const env = getEnv();

  // ---- Request timeout ----
  app.use(requestTimeout);

  // ---- Core middleware ----
  app.use(helmet());
  app.use(apiLimiter);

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

  app.use(express.json({ limit: "50kb", strict: false }));

  app.get("/health", (req, res) => {
    AppResponse.ok(res, {
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    });
  });

  // ---- Modules / Routes ----
  const authModule = AuthModule.init();
  app.use("/api/v1/auth", authModule.router);

  const foodModule = FoodModule.init();
  app.use("/api/v1/food", foodModule.router);

  const entertainmentModule = EntertainmentModule.init();
  app.use("/api/v1/entertainment", entertainmentModule.router);

  const dutyFreeModule = DutyFreeModule.init();
  app.use("/api/v1/dutyfree", dutyFreeModule.router);

  const orderModule = OrderModule.init();
  app.use("/api/v1/orders", orderModule.router);

  // ---- 404 Handler ----
  app.use((req, res, next) => {
    next(
      new AppError(
        `Cannot ${req.method} ${req.url}`,
        404,
        ErrorCodes.NOT_FOUND,
      ),
    );
  });

  // ---- Error handler (last) ----
  app.use(errorHandler);

  return { app };
}
