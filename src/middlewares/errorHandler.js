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

  res.status(500).json({
    error: "Internal Server Error",
    code: ErrorCodes.INTERNAL_ERROR,
  });
};
