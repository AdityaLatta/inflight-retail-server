import { Router } from "express";

export function createDutyFreeRoutes(dutyFreeController) {
  const router = Router();

  router.get("/", dutyFreeController.getAllDutyFree);
  router.get("/:id", dutyFreeController.getDutyFreeById);

  return router;
}
