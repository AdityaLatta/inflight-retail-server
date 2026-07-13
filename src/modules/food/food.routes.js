import { Router } from "express";

import { validate } from "../../middlewares/validate.js";
import { getAllFoodSchema, getFoodByIdSchema } from "./food.schemas.js";

export function createFoodRoutes(foodController) {
  const router = Router();

  router.get("/", validate(getAllFoodSchema), foodController.getAllFood);
  router.get("/:id", validate(getFoodByIdSchema), foodController.getFoodById);

  return router;
}
