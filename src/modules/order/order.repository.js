import { Order } from "./order.model.js";

export class OrderRepository {
  async create(orderData) {
    const order = new Order(orderData);
    return order.save();
  }

  async findByUserId(userId) {
    return Order.find({ user: userId }).sort({ createdAt: -1 });
  }

  async findById(orderId) {
    return Order.findById(orderId);
  }
}
