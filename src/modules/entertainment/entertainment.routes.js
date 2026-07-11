import { Router } from "express";

export function createEntertainmentRoutes(entertainmentController) {
  const router = Router();

  router.get("/", entertainmentController.getAllEntertainment);
  router.get("/:id", entertainmentController.getEntertainmentById);

  return router;
}
