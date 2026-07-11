import { AppResponse } from "../../utils/AppResponse.js";

export class FoodController {
  constructor(foodService) {
    this.foodService = foodService;
  }

  getAllFood = async (req, res, next) => {
    try {
      const { category } = req.query;
      const foods = await this.foodService.getAllFoods(category);
      AppResponse.ok(res, { foods });
    } catch (error) {
      next(error);
    }
  };

  getFoodById = async (req, res, next) => {
    try {
      const food = await this.foodService.getFoodById(req.params.id);
      AppResponse.ok(res, { food });
    } catch (error) {
      next(error);
    }
  };
}
