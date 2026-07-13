import express from "express";
import { requireAuth } from "../../middlewares/requireAuth.js";

import { validate } from "../../middlewares/validate.js";
import { createOrderSchema } from "./order.schemas.js";

export const createOrderRouter = (orderController) => {
  const router = express.Router();

  router.use(requireAuth);

  router.post("/", validate(createOrderSchema), orderController.createOrder);
  router.get("/", orderController.getUserOrders);

  return router;
};
