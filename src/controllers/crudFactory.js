const sanitizeResponse = require("../utils/sanitizeResponse");

const buildCrudController = (Model, options = {}) => {
  const {
    createMessage,
    deleteMessage,
    notFoundMessage = "Record not found.",
    listOptions = {},
    detailOptions = {},
  } = options;

  return {
    async list(_req, res, next) {
      try {
        const records = await Model.findAll(listOptions);
        res.json(sanitizeResponse(records));
      } catch (error) {
        next(error);
      }
    },

    async getById(req, res, next) {
      try {
        const record = await Model.findByPk(req.params.id, detailOptions);
        if (!record) {
          return res.status(404).json({ message: notFoundMessage });
        }

        res.json(sanitizeResponse(record));
      } catch (error) {
        next(error);
      }
    },

    async create(req, res, next) {
      try {
        const record = await Model.create(req.body);
        res.status(201).json({
          message: createMessage || "Record created successfully.",
          data: sanitizeResponse(record),
        });
      } catch (error) {
        next(error);
      }
    },

    async update(req, res, next) {
      try {
        const record = await Model.findByPk(req.params.id);
        if (!record) {
          return res.status(404).json({ message: notFoundMessage });
        }

        await record.update(req.body);
        res.json(sanitizeResponse(record));
      } catch (error) {
        next(error);
      }
    },

    async remove(req, res, next) {
      try {
        const record = await Model.findByPk(req.params.id);
        if (!record) {
          return res.status(404).json({ message: notFoundMessage });
        }

        await record.destroy();
        res.json({ message: deleteMessage || "Record deleted successfully." });
      } catch (error) {
        next(error);
      }
    },
  };
};

module.exports = buildCrudController;
