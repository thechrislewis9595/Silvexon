const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");
const paymentController = require("../controllers/paymentController");

router.post("/initiate", authenticate, paymentController.initiate);
router.post("/verify", authenticate, paymentController.verify);
router.get("/status/:orderId", authenticate, paymentController.getStatus);

module.exports = router;
