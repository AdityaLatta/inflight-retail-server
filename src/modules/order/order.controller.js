import { AppResponse } from "../../utils/AppResponse.js";
import { AppError } from "../../utils/AppError.js";
import { ErrorCodes } from "../../utils/errorCodes.js";

export class OrderController {
  constructor(orderService) {
    this.orderService = orderService;
  }

  createOrder = async (req, res, next) => {
    try {
      const { items, totalAmount } = req.body;
      const userId = req.user.userId; // Provided by requireAuth middleware

      if (!items || !Array.isArray(items) || items.length === 0) {
        throw new AppError(400, "Items array is required and cannot be empty", ErrorCodes.VALIDATION_ERROR);
      }

      const order = await this.orderService.createOrder(userId, items, totalAmount);
      
      AppResponse.created(res, { order });
    } catch (error) {
      next(error);
    }
  };

  getUserOrders = async (req, res, next) => {
    try {
      const userId = req.user.userId;
      const orders = await this.orderService.getUserOrders(userId);
      
      AppResponse.ok(res, { orders });
    } catch (error) {
      next(error);
    }
  };
}
