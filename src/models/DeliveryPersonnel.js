const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class DeliveryPersonnel extends Model {}

DeliveryPersonnel.init(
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
    vehicleType: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("available", "assigned", "inactive"),
      allowNull: false,
      defaultValue: "available",
    },
  },
  {
    sequelize,
    modelName: "DeliveryPersonnel",
    tableName: "delivery_personnel",
    timestamps: true,
  }
);

module.exports = DeliveryPersonnel;
