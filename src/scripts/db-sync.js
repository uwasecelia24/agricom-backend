require("dotenv").config();
const { Sequelize } = require("sequelize");
const db = require("../models");

const syncDatabase = async () => {
  try {
    const bootstrapSequelize = new Sequelize(
      "",
      process.env.DB_USER || "root",
      process.env.DB_PASS || "",
      {
        host: process.env.DB_HOST || "127.0.0.1",
        port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
        dialect: "mysql",
        logging: false,
      }
    );

    await bootstrapSequelize.authenticate();
    await bootstrapSequelize.query(
      `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || "agricom"}\``
    );
    await bootstrapSequelize.close();

    await db.sequelize.authenticate();
    console.log("Database connected successfully");

    await db.sequelize.sync({ force: true });
    console.log("Agricom tables recreated successfully");

    process.exit(0);
  } catch (error) {
    console.error("Database synchronization failed:", error.message);
    process.exit(1);
  }
};

syncDatabase();
