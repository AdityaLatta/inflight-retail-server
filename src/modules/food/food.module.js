import { FoodRepository } from "./food.repository.js";
import { FoodService } from "./food.service.js";
import { FoodController } from "./food.controller.js";
import { createFoodRoutes } from "./food.routes.js";

export class FoodModule {
  static init() {
    const repository = new FoodRepository();
    const service = new FoodService(repository);
    const controller = new FoodController(service);
    const router = createFoodRoutes(controller);

    return {
      router,
      service,
    };
  }
}
