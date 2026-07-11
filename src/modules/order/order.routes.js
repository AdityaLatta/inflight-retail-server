import express from "express";
import { requireAuth } from "../../middlewares/requireAuth.js";

export const createOrderRouter = (orderController) => {
  const router = express.Router();

  router.use(requireAuth);

  router.post("/", orderController.createOrder);
  router.get("/", orderController.getUserOrders);

  return router;
};
