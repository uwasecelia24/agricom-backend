const { OrderItem, Order } = require("../models");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(OrderItem, {
  createMessage: "Order item created successfully.",
  deleteMessage: "Order item deleted successfully.",
  notFoundMessage: "Order item not found.",
  detailOptions: {
    include: [
      {
        model: Order,
        as: "order",
      },
    ],
  },
});
