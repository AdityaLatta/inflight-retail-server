import mongoose from "mongoose";
import { loadEnv } from "../src/config/env.js";
import { connectDB } from "../src/infra/database.js";
import { User } from "../src/modules/user/user.model.js";
import { logger } from "../src/utils/logger.js";

async function seedUser() {
  try {
    // Load environment variables
    loadEnv();

    // Connect to the database
    await connectDB();

    logger.info("Clearing existing users...");
    await User.deleteMany({});

    logger.info("Creating users...");
    const usersData = [
      {
        username: "admin",
        password: "password123",
      },
      {
        username: "9E5D16",
        password: "password123",
      },
    ];

    for (const data of usersData) {
      const user = new User(data);
      await user.save();
    }
    
    logger.info("Users created successfully!");
  } catch (error) {
    logger.error(`Error seeding user: ${error.message}`);
  } finally {
    // Disconnect from database to allow script to exit
    await mongoose.disconnect();
    logger.info("Database connection closed.");
    process.exit(0);
  }
}

seedUser();
