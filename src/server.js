import { getEnv, loadEnv } from "./config/env.js";
import { createApp } from "./app.js";
import { connectDB } from "./infra/database.js";
import { logger } from "./utils/logger.js";

async function startServer() {
  loadEnv();

  await connectDB();

  const { app } = createApp();

  const { PORT } = getEnv();

  app.listen(PORT, () => {
    logger.info(`Server started on port ${PORT}`);
  });
}

startServer().catch((error) => {
  logger.error("Failed to start server", error);
});
