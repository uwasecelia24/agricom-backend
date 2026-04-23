const createResourceRouter = require("./resourceRouter");
const controller = require("../controllers/admin.controller");
const { authorize } = require("../middlewares/auth.middleware");

const adminOnly = [authorize("admin")];

module.exports = createResourceRouter(controller, {
  list: adminOnly,
  detail: adminOnly,
  create: adminOnly,
  update: adminOnly,
  remove: adminOnly,
});
