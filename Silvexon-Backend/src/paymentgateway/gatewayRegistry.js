const razorpay = require("./razorpay/razorpay");
const cashfree = require("./cashfree/cashfree");

const registry = {
  razorpay,
  cashfree,
};

module.exports = registry;
