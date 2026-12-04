const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message;

  // Handle duplicate MongoDB records, such as an existing email.
  if (err.code === 11000) {
    statusCode = 409;
    message = "An account with this email already exists.";
  }

  res.status(statusCode).json({
    status: statusCode >= 500 ? "error" : "fail",
    message:
      statusCode >= 500
        ? "Something went wrong. Please try again later."
        : message,
  });
};

module.exports = errorMiddleware;

