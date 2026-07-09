export const errorHandler = (err, req, res, next) => {
  console.error(err);

  // If a response has already started, let Express handle it.
  if (res.headersSent) {
    return next(err);
  }

  res.status(500).json({
    error: "Internal Server Error",
    code: 500,
  });
};
