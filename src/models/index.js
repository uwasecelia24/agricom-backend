const sequelize = require("../config/db");
const Admin = require("./Admin");
const DeliveryPersonnel = require("./DeliveryPersonnel");
const Farmer = require("./Farmer");
const Supplier = require("./Supplier");
const VetAiSpecialist = require("./VetAiSpecialist");
const Order = require("./Order");
const OrderItem = require("./OrderItem");
const SpecialistRequest = require("./SpecialistRequest");

Farmer.hasMany(Order, {
  foreignKey: "farmerId",
  as: "orders",
});

Order.belongsTo(Farmer, {
  foreignKey: "farmerId",
  as: "farmer",
});

Supplier.hasMany(Order, {
  foreignKey: "supplierId",
  as: "orders",
});

Order.belongsTo(Supplier, {
  foreignKey: "supplierId",
  as: "supplier",
});

DeliveryPersonnel.hasMany(Order, {
  foreignKey: "deliveryPersonnelId",
  as: "assignedOrders",
});

Order.belongsTo(DeliveryPersonnel, {
  foreignKey: "deliveryPersonnelId",
  as: "deliveryPersonnel",
});

Order.hasMany(OrderItem, {
  foreignKey: "orderId",
  as: "items",
});

OrderItem.belongsTo(Order, {
  foreignKey: "orderId",
  as: "order",
});

Farmer.hasMany(SpecialistRequest, {
  foreignKey: "farmerId",
  as: "specialistRequests",
});

SpecialistRequest.belongsTo(Farmer, {
  foreignKey: "farmerId",
  as: "farmer",
});

VetAiSpecialist.hasMany(SpecialistRequest, {
  foreignKey: "vetAiSpecialistId",
  as: "requests",
});

SpecialistRequest.belongsTo(VetAiSpecialist, {
  foreignKey: "vetAiSpecialistId",
  as: "specialist",
});

module.exports = {
  sequelize,
  Admin,
  DeliveryPersonnel,
  Farmer,
  Supplier,
  VetAiSpecialist,
  Order,
  OrderItem,
  SpecialistRequest,
};
