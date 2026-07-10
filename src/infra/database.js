import mongoose from "mongoose";
import { getEnv } from "../config/env.js";
import { logger } from "../utils/logger.js";

export async function connectDB() {
  try {
    const { DATABASE_URL } = getEnv();
    const conn = await mongoose.connect(DATABASE_URL);
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    logger.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
}
