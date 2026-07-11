import { Food } from "./food.model.js";

export class FoodRepository {
  async findAll(filter = {}) {
    return Food.find(filter).sort({ createdAt: -1 });
  }

  async findById(id) {
    return Food.findById(id);
  }
}
