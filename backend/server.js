const dns = require("node:dns");

// Use Google's public DNS resolver.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const path = require("path");

// Load environment variables before importing configuration.
require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const app = require("./app");
const config = require("./config/env");
const connectDB = require("./config/db");

const startServer = async () => {
  try {
    // Connect to MongoDB before starting Express.
    await connectDB();

    const server = app.listen(config.port, () => {
      console.log(
        `Teamflow API is running on http://localhost:${config.port}`
      );
      console.log(`Environment: ${config.nodeEnv}`);
    });

    server.on("error", (error) => {
      console.error("Server startup error:", error.message);
      process.exit(1);
    });
  } catch (error) {
    console.error("Application startup failed:", error.message);
    process.exit(1);
  }
};

startServer();