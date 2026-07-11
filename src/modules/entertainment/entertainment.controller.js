import { AppResponse } from "../../utils/AppResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

export class EntertainmentController {
  constructor(entertainmentService) {
    this.entertainmentService = entertainmentService;
  }

  getAllEntertainment = asyncHandler(async (req, res, next) => {
    const { category } = req.query;
    const entertainments = await this.entertainmentService.getAllEntertainments(category);
    AppResponse.ok(res, { entertainments });
  });

  getEntertainmentById = asyncHandler(async (req, res, next) => {
    const entertainment = await this.entertainmentService.getEntertainmentById(req.params.id);
    AppResponse.ok(res, { entertainment });
  });
}
