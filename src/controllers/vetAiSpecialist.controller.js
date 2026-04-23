const { VetAiSpecialist, SpecialistRequest } = require("../models");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(VetAiSpecialist, {
  createMessage: "Vet AI specialist created successfully.",
  deleteMessage: "Vet AI specialist deleted successfully.",
  notFoundMessage: "Vet AI specialist not found.",
  detailOptions: {
    include: [
      {
        model: SpecialistRequest,
        as: "requests",
      },
    ],
  },
});
