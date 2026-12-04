const express = require("express");

const authController = require("../controllers/auth.controller");
const protect = require("../middleware/auth.middleware");
const validate = require("../middleware/validate");

const {
  registerSchema,
  loginSchema,
} = require("../validators/auth.validation");

const router = express.Router();

// Register a new user
router.post(
  "/register",
  validate(registerSchema),
  authController.register
);

// Log in an existing user
router.post(
  "/login",
  validate(loginSchema),
  authController.login
);

// Log out the current user
router.post("/logout", protect, authController.logout);

// Get the currently authenticated user
router.get("/me", protect, authController.getMe);

module.exports = router;
