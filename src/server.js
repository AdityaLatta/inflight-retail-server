import { getEnv, loadEnv } from "./config/env.js";
import { createApp } from "./app.js";
import { connectDB } from "./infra/database.js";

async function startServer() {
  loadEnv();

  await connectDB();

  const { app } = createApp();

  const { PORT } = getEnv();

  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server", error);
});
