const createResourceRouter = require("./resourceRouter");
const controller = require("../controllers/orderItem.controller");
const { authorize } = require("../middlewares/auth.middleware");

module.exports = createResourceRouter(controller, {
  list: [authorize("admin", "farmer", "supplier")],
  detail: [authorize("admin", "farmer", "supplier")],
  create: [authorize("admin", "farmer", "supplier")],
  update: [authorize("admin", "farmer", "supplier")],
  remove: [authorize("admin")],
});
