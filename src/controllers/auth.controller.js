const bcrypt = require("bcryptjs");
const { Admin, Farmer, Supplier, VetAiSpecialist } = require("../models");
const generateToken = require("../utils/generateToken");
const sanitizeResponse = require("../utils/sanitizeResponse");

const roleModelMap = {
  admin: Admin,
  farmer: Farmer,
  supplier: Supplier,
  vet_ai_specialist: VetAiSpecialist,
};

const getRoleModel = (role) => roleModelMap[role];

const register = async (req, res, next) => {
  try {
    const { role, email, password, ...rest } = req.body;

    if (!role || !email || !password) {
      return res.status(400).json({ message: "role, email and password are required." });
    }

    const Model = getRoleModel(role);
    if (!Model) {
      return res.status(400).json({ message: "Invalid role." });
    }

    const existingUser = await Model.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const payload = { email, password: hashedPassword, ...rest };

    if (role === "admin") {
      payload.role = "admin";
    }

    const user = await Model.create(payload);
    const token = generateToken({ id: user.id, email: user.email, role });

    return res.status(201).json({
      message: "Registration successful.",
      token,
      user: sanitizeResponse(user),
    });
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { role, email, password } = req.body;

    if (!role || !email || !password) {
      return res.status(400).json({ message: "role, email and password are required." });
    }

    const Model = getRoleModel(role);
    if (!Model) {
      return res.status(400).json({ message: "Invalid role." });
    }

    const user = await Model.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isHashedPassword = typeof user.password === "string" && user.password.startsWith("$2");
    const isPasswordValid = isHashedPassword
      ? await bcrypt.compare(password, user.password)
      : password === user.password;

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    if (!isHashedPassword) {
      user.password = await bcrypt.hash(password, 10);
      await user.save();
    }

    const token = generateToken({ id: user.id, email: user.email, role });

    return res.json({
      message: "Login successful.",
      token,
      user: sanitizeResponse(user),
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  register,
  login,
};
