const authRoutes = require("./routes/auth.routes");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const healthRoutes = require("./routes/health.routes");
const notFoundMiddleware = require("./middleware/not-found.middleware");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

// Parse cookies before authentication middleware runs.
app.use(cookieParser());

// API routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);

// Handle unknown routes
app.use(notFoundMiddleware);

// Centralized error handling (must be last)
app.use(errorMiddleware);

module.exports = app;
