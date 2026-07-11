import { Food } from "./food.model.js";

export class FoodRepository {
  async findAll(filter = {}) {
    return await Food.find(filter).sort({ createdAt: -1 });
  }

  async findById(id) {
    return await Food.findById(id);
  }
}
