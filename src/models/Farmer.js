const { DataTypes, Model } = require("sequelize");
const bcrypt = require("bcryptjs");
const sequelize = require("../config/db");

class Farmer extends Model {}

Farmer.init(
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    farmName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    farmLocation: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Farmer",
    tableName: "farmer",
    timestamps: true,
    hooks: {
      async beforeCreate(record) {
        if (record.password && !record.password.startsWith("$2")) {
          record.password = await bcrypt.hash(record.password, 10);
        }
      },
      async beforeUpdate(record) {
        if (record.changed("password") && record.password && !record.password.startsWith("$2")) {
          record.password = await bcrypt.hash(record.password, 10);
        }
      },
    },
  }
);

module.exports = Farmer;
