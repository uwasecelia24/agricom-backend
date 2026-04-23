const errorHandler = (error, _req, res, _next) => {
  console.error(error);

  if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
    return res.status(400).json({
      message: "Validation failed.",
      errors: error.errors?.map((item) => item.message) || [error.message],
    });
  }

  if (error.name === "SequelizeForeignKeyConstraintError") {
    return res.status(400).json({
      message: "Related record does not exist or cannot be deleted because it is in use.",
    });
  }

  return res.status(500).json({
    message: "Internal server error.",
    error: error.message,
  });
};

module.exports = errorHandler;
