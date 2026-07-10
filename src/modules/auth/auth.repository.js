import { User } from "../user/user.model.js";

export class AuthRepository {
  async findByUsername(username) {
    return User.findOne({ username });
  }
}
