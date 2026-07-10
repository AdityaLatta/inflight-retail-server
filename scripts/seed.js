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

    logger.info("Checking for existing dummy user...");
    const existingUser = await User.findOne({ username: "admin" });

    if (existingUser) {
      logger.info("User 'admin' already exists. Skipping creation.");
    } else {
      logger.info("Creating dummy user...");

      // The pre('save') hook in user.model.js will automatically hash the password!
      const dummyUser = new User({
        username: "admin",
        password: "password123",
      });

      await dummyUser.save();
      logger.info("Dummy user created successfully!");
      logger.info("Username: admin");
      logger.info("Password: password123");
    }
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
