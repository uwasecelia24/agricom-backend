const express = require("express");

const createResourceRouter = (controller, middleware = {}) => {
  const router = express.Router();
  const listMiddleware = middleware.list || [];
  const detailMiddleware = middleware.detail || [];
  const createMiddleware = middleware.create || [];
  const updateMiddleware = middleware.update || [];
  const removeMiddleware = middleware.remove || [];

  router.get("/", ...listMiddleware, controller.list);
  router.get("/:id", ...detailMiddleware, controller.getById);
  router.post("/", ...createMiddleware, controller.create);
  router.put("/:id", ...updateMiddleware, controller.update);
  router.delete("/:id", ...removeMiddleware, controller.remove);

  return router;
};

module.exports = createResourceRouter;
