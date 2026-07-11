import { DutyFree } from "./dutyfree.model.js";

export class DutyFreeRepository {
  async findAll(filter = {}) {
    return DutyFree.find(filter).sort({ createdAt: -1 });
  }

  async findById(id) {
    return DutyFree.findById(id);
  }
}
