import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

// Mock env before loading
process.env.DATABASE_URL = "mongodb://localhost/test";
process.env.JWT_SECRET = "my-jwt-secret-min-32-chars-long-test-12345";
process.env.FRONTEND_URL = "http://localhost:3000";

import { loadEnv } from "../src/config/index.js";

// Load test env
loadEnv();

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();

  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    const collection = collections[key];
    await collection.deleteMany({});
  }
});
