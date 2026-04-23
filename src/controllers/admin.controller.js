const { Admin } = require("../models");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(Admin, {
  createMessage: "Admin created successfully.",
  deleteMessage: "Admin deleted successfully.",
  notFoundMessage: "Admin not found.",
});
