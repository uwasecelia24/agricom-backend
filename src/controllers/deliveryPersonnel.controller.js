const { DeliveryPersonnel, Order } = require("../models");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(DeliveryPersonnel, {
  createMessage: "Delivery personnel created successfully.",
  deleteMessage: "Delivery personnel deleted successfully.",
  notFoundMessage: "Delivery personnel not found.",
  detailOptions: {
    include: [
      {
        model: Order,
        as: "assignedOrders",
      },
    ],
  },
});
