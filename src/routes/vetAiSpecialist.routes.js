const createResourceRouter = require("./resourceRouter");
const controller = require("../controllers/vetAiSpecialist.controller");
const { authorize } = require("../middlewares/auth.middleware");

module.exports = createResourceRouter(controller, {
  list: [authorize("admin")],
  detail: [authorize("admin", "vet_ai_specialist")],
  create: [authorize("admin")],
  update: [authorize("admin", "vet_ai_specialist")],
  remove: [authorize("admin")],
});
