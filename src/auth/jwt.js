import jwt from "jsonwebtoken";
import { getEnv } from "../config/env.js";

export function generateToken(payload) {
  const { JWT_SECRET } = getEnv();
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
}

export function verifyToken(token) {
  const { JWT_SECRET } = getEnv();
  return jwt.verify(token, JWT_SECRET);
}
