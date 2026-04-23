const { Supplier, Order } = require("../models");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(Supplier, {
  createMessage: "Supplier created successfully.",
  deleteMessage: "Supplier deleted successfully.",
  notFoundMessage: "Supplier not found.",
  detailOptions: {
    include: [
      {
        model: Order,
        as: "orders",
      },
    ],
  },
});
