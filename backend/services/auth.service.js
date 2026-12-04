const User = require("../models/User");
const { hashPassword, verifyPassword } = require("../utils/password");

// Register a new user
const registerUser = async ({ name, email, password }) => {
  // Check whether the email is already registered.
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error("An account with this email already exists.");
    error.statusCode = 409;
    throw error;
  }

  // Hash the password before saving it.
  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return user;
};

// Authenticate an existing user
const loginUser = async ({ email, password }) => {
  // Explicitly select the password hash because the schema uses select: false.
  const user = await User.findOne({ email }).select("+password");

  if (!user || !user.isActive) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  const isPasswordValid = await verifyPassword(password, user.password);

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  return user;
};

// Export authentication service functions.
module.exports = {
  registerUser,
  loginUser,
};
