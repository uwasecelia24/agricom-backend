const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class SpecialistRequest extends Model {}

SpecialistRequest.init(
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    farmerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "farmer",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    vetAiSpecialistId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "vet_ai_specialist",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "assigned", "resolved", "closed"),
      allowNull: false,
      defaultValue: "pending",
    },
    requestedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: "SpecialistRequest",
    tableName: "specialist_requests",
    timestamps: true,
  }
);

module.exports = SpecialistRequest;
