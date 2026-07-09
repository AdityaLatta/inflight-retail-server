import { getEnv } from "../config/index.js";

export function requestTimeout(req, res, next) {
  const { REQUEST_TIMEOUT_MS } = getEnv();
  req.setTimeout(REQUEST_TIMEOUT_MS);
  res.setTimeout(REQUEST_TIMEOUT_MS, () => {
    if (!res.headersSent) {
      res
        .status(408)
        .json({ error: "Request Timeout", requestId: req.requestId });
    }
  });
  next();
}
