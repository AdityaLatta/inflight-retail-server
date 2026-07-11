import { AppError } from "../../utils/AppError.js";

export class EntertainmentService {
  constructor(entertainmentRepository) {
    this.entertainmentRepository = entertainmentRepository;
  }

  async getAllEntertainments(category) {
    const filter = {};
    if (category) {
      filter.category = category;
    }
    return await this.entertainmentRepository.findAll(filter);
  }

  async getEntertainmentById(id) {
    const entertainment = await this.entertainmentRepository.findById(id);
    if (!entertainment) {
      throw new AppError("Entertainment item not found", 404);
    }
    return entertainment;
  }
}
