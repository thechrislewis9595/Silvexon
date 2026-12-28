const express = require("express");
const router = express.Router();
const webhookAuth = require("../middleware/webhookAuth");
const webhookController = require("../controllers/webhookController");

router.post("/:gateway", webhookAuth, webhookController.handle);

module.exports = router;
