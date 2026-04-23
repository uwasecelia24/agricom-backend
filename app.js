const express = require("express");
const path = require("path");
const sequelize = require("./src/config/db");
const apiRoutes = require("./src/routes");
const errorHandler = require("./src/middlewares/error.middleware");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use("/api", apiRoutes);

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "src", "views", "main.html"));
});

app.get("/login", (_req, res) => {
  res.sendFile(path.join(__dirname, "src", "views", "login.html"));
});

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use(errorHandler);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");

    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
