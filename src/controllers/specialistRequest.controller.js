const {
  SpecialistRequest,
  Farmer,
  VetAiSpecialist,
} = require("../models");
const buildCrudController = require("./crudFactory");

const requestIncludes = [
  {
    model: Farmer,
    as: "farmer",
  },
  {
    model: VetAiSpecialist,
    as: "specialist",
  },
];

module.exports = buildCrudController(SpecialistRequest, {
  createMessage: "Specialist request created successfully.",
  deleteMessage: "Specialist request deleted successfully.",
  notFoundMessage: "Specialist request not found.",
  listOptions: {
    include: requestIncludes,
  },
  detailOptions: {
    include: requestIncludes,
  },
});
