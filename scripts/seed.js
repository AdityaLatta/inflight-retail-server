import mongoose from "mongoose";
import { loadEnv } from "../src/config/env.js";
import { connectDB } from "../src/infra/database.js";
import { User } from "../src/modules/user/user.model.js";

async function seedUser() {
  try {
    // Load environment variables
    loadEnv();

    // Connect to the database
    await connectDB();

    console.log("Checking for existing dummy user...");
    const existingUser = await User.findOne({ username: "admin" });

    if (existingUser) {
      console.log("User 'admin' already exists. Skipping creation.");
    } else {
      console.log("Creating dummy user...");

      // The pre('save') hook in user.model.js will automatically hash the password!
      const dummyUser = new User({
        username: "admin",
        password: "password123",
      });

      await dummyUser.save();
      console.log("Dummy user created successfully!");
      console.log("Username: admin");
      console.log("Password: password123");
    }
  } catch (error) {
    console.error("Error seeding user:", error);
  } finally {
    // Disconnect from database to allow script to exit
    await mongoose.disconnect();
    console.log("Database connection closed.");
    process.exit(0);
  }
}

seedUser();
