const express = require("express");
const { authenticate } = require("../middlewares/auth.middleware");
const authRoutes = require("./auth.routes");
const adminRoutes = require("./admin.routes");
const deliveryPersonnelRoutes = require("./deliveryPersonnel.routes");
const farmerRoutes = require("./farmer.routes");
const orderRoutes = require("./order.routes");
const orderItemRoutes = require("./orderItem.routes");
const specialistRequestRoutes = require("./specialistRequest.routes");
const supplierRoutes = require("./supplier.routes");
const vetAiSpecialistRoutes = require("./vetAiSpecialist.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use(authenticate);

router.use("/admins", adminRoutes);
router.use("/delivery-personnel", deliveryPersonnelRoutes);
router.use("/farmers", farmerRoutes);
router.use("/orders", orderRoutes);
router.use("/order-items", orderItemRoutes);
router.use("/specialist-requests", specialistRequestRoutes);
router.use("/suppliers", supplierRoutes);
router.use("/vet-ai-specialists", vetAiSpecialistRoutes);

module.exports = router;
