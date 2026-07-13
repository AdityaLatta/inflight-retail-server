import { AppError } from "../utils/AppError.js";
import { ErrorCodes } from "../utils/errorCodes.js";
import { z } from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    const validatedData = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    
    if (validatedData.body) req.body = validatedData.body;
    
    if (validatedData.query) {
      for (const key in req.query) delete req.query[key];
      Object.assign(req.query, validatedData.query);
    }
    
    if (validatedData.params) {
      for (const key in req.params) delete req.params[key];
      Object.assign(req.params, validatedData.params);
    }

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
