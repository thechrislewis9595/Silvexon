const PaymentService = require("../services/paymentService");

exports.handle = async (req, res) => {
  try {
    const { gateway } = req.params;
    const rawBody = req.body.toString("utf8"); // raw body preserved
    const signature =
      req.headers["x-razorpay-signature"] || req.headers["x-webhook-signature"];
    const timestamp = req.headers["x-webhook-timestamp"];

    const payload = JSON.parse(rawBody);

    const result = await PaymentService.handleWebhook({
      gatewayName: gateway,
      rawBody,
      signature,
      timestamp,
      payload,
    });

    res.json({ success: true, ...result });
  } catch (error) {
    console.error("Webhook error:", error.message);
    res.status(400).json({ success: false, message: error.message });
  }
};
