import jwt from "jsonwebtoken";
import { getEnv } from "../config/env.js";

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const { JWT_SECRET } = getEnv();
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Contains userId and username
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}
