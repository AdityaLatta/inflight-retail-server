import jwt from "jsonwebtoken";
import { getEnv } from "../../config/env.js";

export class AuthService {
  constructor(authRepository) {
    this.authRepository = authRepository;
  }

  async login(username, password) {
    const user = await this.authRepository.findByUsername(username);
    if (!user) {
      throw new Error("Invalid username or password");
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new Error("Invalid username or password");
    }

    const { JWT_SECRET } = getEnv();
    const token = jwt.sign(
      { userId: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: "1d" } // Token expires in 1 day as per plan
    );

    return { token, user: { id: user._id, username: user.username } };
  }

  async getUserByUsername(username) {
    const user = await this.authRepository.findByUsername(username);
    if (!user) return null;
    return { id: user._id, username: user.username };
  }
}
