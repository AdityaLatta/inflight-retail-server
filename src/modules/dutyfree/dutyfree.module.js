import { DutyFreeRepository } from "./dutyfree.repository.js";
import { DutyFreeService } from "./dutyfree.service.js";
import { DutyFreeController } from "./dutyfree.controller.js";
import { createDutyFreeRoutes } from "./dutyfree.routes.js";

export class DutyFreeModule {
  static init() {
    const repository = new DutyFreeRepository();
    const service = new DutyFreeService(repository);
    const controller = new DutyFreeController(service);
    const router = createDutyFreeRoutes(controller);

    return {
      router,
      service,
    };
  }
}
