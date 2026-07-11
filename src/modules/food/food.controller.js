import { AppResponse } from "../../utils/AppResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

export class FoodController {
  constructor(foodService) {
    this.foodService = foodService;
  }

  getAllFood = asyncHandler(async (req, res, next) => {
    const { category } = req.query;
    const foods = await this.foodService.getAllFoods(category);
    AppResponse.ok(res, { foods });
  });

  getFoodById = asyncHandler(async (req, res, next) => {
    const food = await this.foodService.getFoodById(req.params.id);
    AppResponse.ok(res, { food });
  });
}
