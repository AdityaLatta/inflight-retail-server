import { AppError } from "../utils/AppError.js";
import { logger } from "../utils/logger.js";
import { ErrorCodes } from "../utils/errorCodes.js";

export const errorHandler = (err, req, res, next) => {
  logger.error(err.stack || err.message || err);

  // If a response has already started, let Express handle it.
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message,
      code: err.errorCode || err.statusCode,
    });
  }

  // Handle Mongoose Validation Error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      error: `Validation Error: ${messages.join(", ")}`,
      code: ErrorCodes.VALIDATION_ERROR,
    });
  }

  // Handle Mongoose Cast Error
  if (err.name === "CastError") {
    return res.status(400).json({
      error: `Invalid ${err.path}: ${err.value}`,
      code: ErrorCodes.VALIDATION_ERROR,
    });
  }

  res.status(500).json({
    error: "Internal Server Error",
    code: ErrorCodes.INTERNAL_ERROR,
  });
};
