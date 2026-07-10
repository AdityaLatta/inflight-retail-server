import { AppError } from "../utils/AppError.js";
import { ErrorCodes } from "../utils/errorCodes.js";
import { z } from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    const validatedData = schema.parse(req.body);
    req.body = validatedData;
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Format Zod errors into a readable string
      const errorMessage = error.issues.map((e) => `${e.path.join(".")}: ${e.message}`).join(", ");
      return next(new AppError(errorMessage, 400, ErrorCodes.VALIDATION_ERROR));
    }
    next(new AppError("Validation failed", 400, ErrorCodes.VALIDATION_ERROR));
  }
};
