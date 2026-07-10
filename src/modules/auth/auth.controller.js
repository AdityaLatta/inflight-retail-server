import { AppError } from "../../utils/AppError.js";
import { AppResponse } from "../../utils/AppResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ErrorCodes } from "../../utils/errorCodes.js";

export class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  // Arrow function to bind 'this' automatically
  login = asyncHandler(async (req, res, next) => {
    // req.body is already validated by Zod at this point
    const { username, password } = req.body;
    
    const { token, user } = await this.authService.login(username, password);
    
    AppResponse.ok(res, {
      message: "Login successful",
      token, // Using bearer token in response body
      user
    });
  });

  getMe = asyncHandler(async (req, res, next) => {
    if (!req.user) {
      throw new AppError("Unauthorized", 401, ErrorCodes.UNAUTHORIZED);
    }
    const user = await this.authService.getUserByUsername(req.user.username);
    if (!user) {
      throw new AppError("User not found", 404, ErrorCodes.NOT_FOUND);
    }
    AppResponse.ok(res, { user });
  });

  logout = asyncHandler(async (req, res, next) => {
    AppResponse.message(res, "Logged out successfully");
  });
}
