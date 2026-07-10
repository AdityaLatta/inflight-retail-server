import { Router } from "express";
import { requireAuth } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.js";
import { loginSchema } from "./auth.schemas.js";

export function createAuthRouter(authController) {
  const router = Router();

  router.post("/login", validate(loginSchema), authController.login);
  router.post("/logout", authController.logout);
  router.get("/me", requireAuth, authController.getMe);

  return router;
}
