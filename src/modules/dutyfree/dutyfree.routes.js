import { Router } from "express";

import { validate } from "../../middlewares/validate.js";
import { getAllDutyFreeSchema, getDutyFreeByIdSchema } from "./dutyfree.schemas.js";

export function createDutyFreeRoutes(dutyFreeController) {
  const router = Router();

  router.get("/", validate(getAllDutyFreeSchema), dutyFreeController.getAllDutyFree);
  router.get("/:id", validate(getDutyFreeByIdSchema), dutyFreeController.getDutyFreeById);

  return router;
}
