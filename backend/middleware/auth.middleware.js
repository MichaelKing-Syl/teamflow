const User = require("../models/User");
const { verifyToken } = require("../utils/token");
const { COOKIE_NAME } = require("../utils/cookie");

const protect = async (req, res, next) => {
  try {
    // Get the authentication token from the HTTP-only cookie.
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
      const error = new Error("Authentication required. Please log in.");
      error.statusCode = 401;
      return next(error);
    }

    let decoded;

    try {
      decoded = verifyToken(token);
    } catch (error) {
      if (
        error.name === "JsonWebTokenError" ||
        error.name === "TokenExpiredError" ||
        error.name === "NotBeforeError"
      ) {
        const authError = new Error(
          "Invalid or expired authentication token."
        );
        authError.statusCode = 401;
        return next(authError);
      }

      return next(error);
    }

    // Find the user associated with the token.
    const user = await User.findById(decoded.id);

    if (!user || !user.isActive) {
      const error = new Error("User not found or account is inactive.");
      error.statusCode = 401;
      return next(error);
    }

    // Make the authenticated user available to protected routes.
    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = protect;
