import { generateToken } from "../../auth/jwt.js";
import { AppError } from "../../utils/AppError.js";
import { ErrorCodes } from "../../utils/errorCodes.js";

export class AuthService {
  constructor(authRepository) {
    this.authRepository = authRepository;
  }

  async login(username, password) {
    const user = await this.authRepository.findByUsername(username);
    if (!user) {
      throw new AppError("Invalid username or password", 401, ErrorCodes.UNAUTHORIZED);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new AppError("Invalid username or password", 401, ErrorCodes.UNAUTHORIZED);
    }

    const token = generateToken({ userId: user._id, username: user.username });

    return { token, user: { id: user._id, username: user.username } };
  }

  async getUserByUsername(username) {
    const user = await this.authRepository.findByUsername(username);
    if (!user) return null;
    return { id: user._id, username: user.username };
  }
}
