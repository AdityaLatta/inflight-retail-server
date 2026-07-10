import { Router } from "express";
import { requireAuth } from "../../middlewares/auth.middleware.js";

export function createAuthRouter(authController) {
  const router = Router();

  router.post("/login", authController.login);
  router.post("/logout", authController.logout);
  router.get("/me", requireAuth, authController.getMe);

  return router;
}
