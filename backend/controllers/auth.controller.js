const authService = require("../services/auth.service");
const { generateToken } = require("../utils/token");
const {
  setAuthCookie,
  clearAuthCookie,
} = require("../utils/cookie");

// Register a new user
const register = async (req, res, next) => {
  try {
    const user = await authService.registerUser(req.body);

    const token = generateToken(user._id);
    setAuthCookie(res, token);

    res.status(201).json({
      status: "success",
      message: "Account created successfully.",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Log in an existing user
const login = async (req, res, next) => {
  try {
    const user = await authService.loginUser(req.body);

    const token = generateToken(user._id);
    setAuthCookie(res, token);

    res.status(200).json({
      status: "success",
      message: "Login successful.",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Log out the current user
const logout = (req, res) => {
  clearAuthCookie(res);

  res.status(200).json({
    status: "success",
    message: "Logout successful.",
  });
};

// Get the currently authenticated user
const getMe = (req, res) => {
  res.status(200).json({
    status: "success",
    data: {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
      },
    },
  });
};

module.exports = {
  register,
  login,
  logout,
  getMe,
};
