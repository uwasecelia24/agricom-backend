const createResourceRouter = require("./resourceRouter");
const controller = require("../controllers/specialistRequest.controller");
const { authorize } = require("../middlewares/auth.middleware");

module.exports = createResourceRouter(controller, {
  list: [authorize("admin", "farmer", "vet_ai_specialist")],
  detail: [authorize("admin", "farmer", "vet_ai_specialist")],
  create: [authorize("admin", "farmer")],
  update: [authorize("admin", "farmer", "vet_ai_specialist")],
  remove: [authorize("admin", "farmer")],
});
