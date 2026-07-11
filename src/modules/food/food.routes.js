import { Router } from "express";

export function createFoodRoutes(foodController) {
  const router = Router();

  router.get("/", foodController.getAllFood);
  router.get("/:id", foodController.getFoodById);

  return router;
}
