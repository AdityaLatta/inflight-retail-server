import { Entertainment } from "./entertainment.model.js";

export class EntertainmentRepository {
  async findAll(filter = {}) {
    return Entertainment.find(filter).sort({ createdAt: -1 });
  }

  async findById(id) {
    return Entertainment.findById(id);
  }
}
