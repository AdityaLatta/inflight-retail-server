import { AppResponse } from "../../utils/AppResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

export class DutyFreeController {
  constructor(dutyFreeService) {
    this.dutyFreeService = dutyFreeService;
  }

  getAllDutyFree = asyncHandler(async (req, res, next) => {
    const { category } = req.query;
    const dutyFrees = await this.dutyFreeService.getAllDutyFrees(category);
    AppResponse.ok(res, { dutyFrees });
  });

  getDutyFreeById = asyncHandler(async (req, res, next) => {
    const dutyFree = await this.dutyFreeService.getDutyFreeById(req.params.id);
    AppResponse.ok(res, { dutyFree });
  });
}
