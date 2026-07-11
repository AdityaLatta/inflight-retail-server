import { Order } from "./order.model.js";

export class OrderRepository {
  async create(orderData) {
    const order = new Order(orderData);
    return await order.save();
  }

  async findByUserId(userId) {
    return await Order.find({ user: userId }).sort({ createdAt: -1 });
  }

  async findById(orderId) {
    return await Order.findById(orderId);
  }
}
