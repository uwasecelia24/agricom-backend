const createResourceRouter = require("./resourceRouter");
const controller = require("../controllers/farmer.controller");
const { authorize } = require("../middlewares/auth.middleware");

module.exports = createResourceRouter(controller, {
  list: [authorize("admin")],
  detail: [authorize("admin", "farmer")],
  create: [authorize("admin")],
  update: [authorize("admin", "farmer")],
  remove: [authorize("admin")],
});
