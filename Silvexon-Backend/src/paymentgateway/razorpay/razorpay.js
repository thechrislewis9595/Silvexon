const Razorpay = require("razorpay");
const crypto = require("crypto");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

module.exports = {
  name: "razorpay",

  async createOrder({ amount, currency = "INR", receipt, notes = {} }) {
    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100), // paise
      currency,
      receipt,
      notes,
    });
    return {
      gatewayOrderId: order.id,
      amount: order.amount / 100,
      currency: order.currency,
    };
  },

  verifyPayment({
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  }) {
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");
    return expected === razorpay_signature;
  },

  async refund({ gatewayPaymentId, amount, notes = {} }) {
    const refund = await razorpay.payments.refund(gatewayPaymentId, {
      amount: Math.round(amount * 100),
      notes,
    });
    return {
      gatewayRefundId: refund.id,
      amount: refund.amount / 100,
      status: refund.status,
    };
  },

  // Webhook verification — uses raw body
  verifyWebhook(rawBody, signature) {
    if (!signature) return false;
    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
      .update(rawBody)
      .digest("hex");
    return expected === signature;
  },

  // Parse webhook into normalized event
  parseWebhook(payload) {
    const event = payload.event;
    const payment = payload.payload?.payment?.entity;
    if (!payment) return null;

    return {
      gatewayEventId: payment.id,
      eventType: event,
      orderId: payment.order_id, // this is gateway_order_id
      paymentId: payment.id,
      amount: payment.amount / 100,
      status: event === "payment.captured" ? "paid" : "failed",
      raw: payload,
    };
  },
};
