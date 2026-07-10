import { verifyToken } from "../auth/jwt.js";
import { AppError } from "../utils/AppError.js";
import { ErrorCodes } from "../utils/errorCodes.js";

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Unauthorized", 401, ErrorCodes.UNAUTHORIZED));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded; // Contains userId and username
    next();
  } catch (error) {
    return next(
      new AppError("Invalid or expired token", 401, ErrorCodes.UNAUTHORIZED),
    );
  }
}
