import { Router } from "express";

import { validate } from "../../middlewares/validate.js";
import { getAllEntertainmentSchema, getEntertainmentByIdSchema } from "./entertainment.schemas.js";

export function createEntertainmentRoutes(entertainmentController) {
  const router = Router();

  router.get("/", validate(getAllEntertainmentSchema), entertainmentController.getAllEntertainment);
  router.get("/:id", validate(getEntertainmentByIdSchema), entertainmentController.getEntertainmentById);

  return router;
}
