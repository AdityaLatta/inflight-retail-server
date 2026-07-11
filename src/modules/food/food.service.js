import { AppError } from "../../utils/AppError.js";

export class FoodService {
  constructor(foodRepository) {
    this.foodRepository = foodRepository;
  }

  async getAllFoods(category) {
    const filter = {};
    if (category) {
      filter.category = category;
    }
    return await this.foodRepository.findAll(filter);
  }

  async getFoodById(id) {
    const food = await this.foodRepository.findById(id);
    if (!food) {
      throw new AppError("Food item not found", 404);
    }
    return food;
  }
}
