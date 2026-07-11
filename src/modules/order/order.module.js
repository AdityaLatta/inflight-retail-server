import { OrderRepository } from "./order.repository.js";
import { OrderService } from "./order.service.js";
import { OrderController } from "./order.controller.js";
import { createOrderRouter } from "./order.routes.js";

export class OrderModule {
  static init() {
    const repository = new OrderRepository();
    const service = new OrderService(repository);
    const controller = new OrderController(service);
    const router = createOrderRouter(controller);

    return { router, service, repository };
  }
}
