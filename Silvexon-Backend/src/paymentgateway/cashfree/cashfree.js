const crypto = require('crypto');
const { Cashfree, CFEnvironment } = require('cashfree-pg');

Cashfree.XClientId = process.env.CASHFREE_APP_ID;
Cashfree.XClientSecret = process.env.CASHFREE_SECRET_KEY;
Cashfree.XEnvironment = CFEnvironment.SANDBOX;

module.exports = {
  name: "cashfree",

  async createOrder({ amount, currency = "INR", receipt, notes = {} }) {
    const request = {
      order_amount: amount,
      order_currency: currency,
      order_id: receipt, // Cashfree uses your order id
      customer_details: {
        customer_id: `user_${Date.now()}`,
        customer_phone: "9999999999", // replace with real phone from order
      },
      order_meta: {
        return_url: `${process.env.PUBLIC_BASE_URL}/api/webhooks/cashfree`,
      },
    };
    const response = await Cashfree.PGCreateOrder(request);
    return {
      gatewayOrderId: response.data.order_id,
      amount: response.data.order_amount,
      currency: response.data.order_currency,
      paymentLink: response.data.payment_link,
    };
  },

  verifyPayment({ order_id }) {
    return true; // handled by webhook + status check
  },

  async refund({ gatewayPaymentId, amount, notes = {} }) {
    const response = await Cashfree.PGOrderCreateRefund(gatewayPaymentId, {
      refund_amount: amount,
      refund_id: `refund_${Date.now()}`,
      refund_note: notes.reason || "Refund",
    });
    return {
      gatewayRefundId: response.data.cf_refund_id,
      amount: response.data.refund_amount,
      status: response.data.refund_status,
    };
  },

  verifyWebhook(rawBody, signature, timestamp) {
    if (!signature || !timestamp) return false;
    const body = timestamp + rawBody;
    const expected = crypto
      .createHmac("sha256", process.env.CASHFREE_WEBHOOK_SECRET)
      .update(body)
      .digest("base64");
    return expected === signature;
  },

  parseWebhook(payload) {
    const data = payload.data;
    if (!data) return null;

    return {
      gatewayEventId: data.order?.order_id || data.payment?.cf_payment_id,
      eventType: payload.type,
      orderId: data.order?.order_id,
      paymentId: data.payment?.cf_payment_id,
      amount: data.order?.order_amount,
      status: payload.type === "PAYMENT_SUCCESS_WEBHOOK" ? "paid" : "failed",
      raw: payload,
    };
  },
};
