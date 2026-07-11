import { EntertainmentRepository } from "./entertainment.repository.js";
import { EntertainmentService } from "./entertainment.service.js";
import { EntertainmentController } from "./entertainment.controller.js";
import { createEntertainmentRoutes } from "./entertainment.routes.js";

export class EntertainmentModule {
  static init() {
    const repository = new EntertainmentRepository();
    const service = new EntertainmentService(repository);
    const controller = new EntertainmentController(service);
    const router = createEntertainmentRoutes(controller);

    return {
      router,
      service,
    };
  }
}
