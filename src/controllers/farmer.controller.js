const { Farmer, Order, SpecialistRequest } = require("../models");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(Farmer, {
  createMessage: "Farmer created successfully.",
  deleteMessage: "Farmer deleted successfully.",
  notFoundMessage: "Farmer not found.",
  detailOptions: {
    include: [
      {
        model: Order,
        as: "orders",
      },
      {
        model: SpecialistRequest,
        as: "specialistRequests",
      },
    ],
  },
});
