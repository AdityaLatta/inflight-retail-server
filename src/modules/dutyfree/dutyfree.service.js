import { AppError } from "../../utils/AppError.js";

export class DutyFreeService {
  constructor(dutyFreeRepository) {
    this.dutyFreeRepository = dutyFreeRepository;
  }

  async getAllDutyFrees(category) {
    const filter = {};
    if (category) {
      filter.category = category;
    }
    return await this.dutyFreeRepository.findAll(filter);
  }

  async getDutyFreeById(id) {
    const dutyFree = await this.dutyFreeRepository.findById(id);
    if (!dutyFree) {
      throw new AppError("Duty free item not found", 404);
    }
    return dutyFree;
  }
}
