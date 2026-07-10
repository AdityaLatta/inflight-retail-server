import { AuthRepository } from "./auth.repository.js";
import { AuthService } from "./auth.service.js";
import { AuthController } from "./auth.controller.js";
import { createAuthRouter } from "./auth.routes.js";

export class AuthModule {
  static init() {
    // Dependency Injection
    const repository = new AuthRepository();
    const service = new AuthService(repository);
    const controller = new AuthController(service);
    const router = createAuthRouter(controller);

    return { router, controller, service, repository };
  }
}
