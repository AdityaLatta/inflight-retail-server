import mongoose from "mongoose";
import { getEnv } from "../config/env.js";

export async function connectDB() {
  try {
    const { DATABASE_URL } = getEnv();
    const conn = await mongoose.connect(DATABASE_URL);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
}
