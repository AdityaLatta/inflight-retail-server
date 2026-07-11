import { AppResponse } from "../../utils/AppResponse.js";

export class DutyFreeController {
  constructor(dutyFreeService) {
    this.dutyFreeService = dutyFreeService;
  }

  getAllDutyFree = async (req, res, next) => {
    try {
      const { category } = req.query;
      const dutyFrees = await this.dutyFreeService.getAllDutyFrees(category);
      AppResponse.ok(res, { dutyFrees });
    } catch (error) {
      next(error);
    }
  };

  getDutyFreeById = async (req, res, next) => {
    try {
      const dutyFree = await this.dutyFreeService.getDutyFreeById(req.params.id);
      AppResponse.ok(res, { dutyFree });
    } catch (error) {
      next(error);
    }
  };
}
