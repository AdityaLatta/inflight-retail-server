import request from "supertest";
import { createApp } from "../src/app.js";
import { User } from "../src/modules/user/user.model.js";

describe("Auth Endpoints", () => {
  let app;

  beforeAll(async () => {
    const appInstance = createApp();
    app = appInstance.app;
  });

  beforeEach(async () => {
    // Insert a test user directly into the database
    // The mongoose pre('save') hook will automatically hash the password
    await User.create({
      username: "testuser",
      password: "password123",
    });
  });

  describe("POST /api/v1/auth/login", () => {
    it("should return 400 if validation fails (missing username)", async () => {
      const response = await request(app)
        .post("/api/v1/auth/login")
        .send({ password: "password123" });

      expect(response.status).toBe(400);
      expect(response.body.code).toBe("ERR_VALIDATION_FAILED");
      expect(response.body.error).toContain("username");
    });

    it("should return 401 if credentials are invalid", async () => {
      const response = await request(app)
        .post("/api/v1/auth/login")
        .send({ username: "testuser", password: "wrongpassword" });

      expect(response.status).toBe(401);
      expect(response.body.code).toBe("ERR_UNAUTHORIZED");
      expect(response.body.error).toBe("Invalid username or password");
    });

    it("should return 200 and a token if credentials are valid", async () => {
      const response = await request(app)
        .post("/api/v1/auth/login")
        .send({ username: "testuser", password: "password123" });

      expect(response.status).toBe(200);
      expect(response.body.data.message).toBe("Login successful");
      expect(response.body.data.token).toBeDefined();
      expect(response.body.data.user.username).toBe("testuser");
      // Ensure password was stripped by toJSON
      expect(response.body.data.user.password).toBeUndefined();
    });
  });

  describe("GET /api/v1/auth/me", () => {
    it("should return 401 if no token is provided", async () => {
      const response = await request(app).get("/api/v1/auth/me");
      expect(response.status).toBe(401);
      expect(response.body.error).toBe("Unauthorized");
    });

    it("should return 200 and the user profile if a valid token is provided", async () => {
      // First, log in to get a token
      const loginRes = await request(app)
        .post("/api/v1/auth/login")
        .send({ username: "testuser", password: "password123" });
      
      const token = loginRes.body.data.token;

      // Then request /me
      const response = await request(app)
        .get("/api/v1/auth/me")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.data.user.username).toBe("testuser");
    });
  });
});
