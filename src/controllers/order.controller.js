const {
  Order,
  Farmer,
  Supplier,
  DeliveryPersonnel,
  OrderItem,
} = require("../models");
const buildCrudController = require("./crudFactory");

const orderIncludes = [
  {
    model: Farmer,
    as: "farmer",
  },
  {
    model: Supplier,
    as: "supplier",
  },
  {
    model: DeliveryPersonnel,
    as: "deliveryPersonnel",
  },
  {
    model: OrderItem,
    as: "items",
  },
];

module.exports = buildCrudController(Order, {
  createMessage: "Order created successfully.",
  deleteMessage: "Order deleted successfully.",
  notFoundMessage: "Order not found.",
  listOptions: {
    include: orderIncludes,
  },
  detailOptions: {
    include: orderIncludes,
  },
});
