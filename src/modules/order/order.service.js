export class OrderService {
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }

  async createOrder(userId, items, totalAmount) {
    if (!items || items.length === 0) {
      throw new Error("Cannot create order without items");
    }
    
    const orderData = {
      user: userId,
      items,
      totalAmount,
      status: "completed" // Default to completed for demo purposes
    };

    return await this.orderRepository.create(orderData);
  }

  async getUserOrders(userId) {
    return await this.orderRepository.findByUserId(userId);
  }
}
