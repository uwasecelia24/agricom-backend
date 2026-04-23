const createResourceRouter = require("./resourceRouter");
const controller = require("../controllers/supplier.controller");
const { authorize } = require("../middlewares/auth.middleware");

module.exports = createResourceRouter(controller, {
  list: [authorize("admin")],
  detail: [authorize("admin", "supplier")],
  create: [authorize("admin")],
  update: [authorize("admin", "supplier")],
  remove: [authorize("admin")],
});
