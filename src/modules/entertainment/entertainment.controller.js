import { AppResponse } from "../../utils/AppResponse.js";

export class EntertainmentController {
  constructor(entertainmentService) {
    this.entertainmentService = entertainmentService;
  }

  getAllEntertainment = async (req, res, next) => {
    try {
      const { category } = req.query;
      const entertainments = await this.entertainmentService.getAllEntertainments(category);
      AppResponse.ok(res, { entertainments });
    } catch (error) {
      next(error);
    }
  };

  getEntertainmentById = async (req, res, next) => {
    try {
      const entertainment = await this.entertainmentService.getEntertainmentById(req.params.id);
      AppResponse.ok(res, { entertainment });
    } catch (error) {
      next(error);
    }
  };
}
