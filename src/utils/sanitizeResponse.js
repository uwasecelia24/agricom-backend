const sanitizeResponse = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeResponse(item));
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  const plain = typeof value.toJSON === "function" ? value.toJSON() : value;
  if (!plain || typeof plain !== "object") {
    return plain;
  }

  return Object.entries(plain).reduce((acc, [key, item]) => {
    if (key === "password") {
      return acc;
    }

    acc[key] = sanitizeResponse(item);
    return acc;
  }, {});
};

module.exports = sanitizeResponse;
