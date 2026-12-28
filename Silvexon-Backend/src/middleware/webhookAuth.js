const express = require("express");

module.exports = express.raw({ type: "application/json", limit: "2mb" });
