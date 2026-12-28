const db = require("../config/db");
const registry = require("../paymentgateway/gatewayRegistry");

class PaymentService {
  // Create payment row + call gateway
  static async initiate({
    orderId,
    userId,
    amount,
    gatewayName,
    userEmail,
    userPhone,
  }) {
    const gateway = registry[gatewayName];
    if (!gateway) throw new Error(`Unknown gateway: ${gatewayName}`);

    // Get order
    const [orders] = await db.execute("SELECT * FROM orders WHERE id = ?", [
      orderId,
    ]);
    if (!orders.length) throw new Error("Order not found");
    const order = orders[0];

    // Create gateway order
    const gatewayOrder = await gateway.createOrder({
      amount,
      receipt: `ORD-${orderId}-${Date.now()}`,
      notes: { orderId: String(orderId), userId: String(userId) },
    });

    // Save payment row
    const [result] = await db.execute(
      `INSERT INTO payments 
       (order_id, user_id, gateway, gateway_order_id, amount, currency, status, payment_link)
       VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)`,
      [
        orderId,
        userId,
        gatewayName,
        gatewayOrder.gatewayOrderId,
        gatewayOrder.amount,
        gatewayOrder.currency || "INR",
        gatewayOrder.paymentLink || null,
      ],
    );

    return {
      paymentId: result.insertId,
      gatewayOrderId: gatewayOrder.gatewayOrderId,
      amount: gatewayOrder.amount,
      currency: gatewayOrder.currency || "INR",
      paymentLink: gatewayOrder.paymentLink || null,
      keyId: gatewayName === "razorpay" ? process.env.RAZORPAY_KEY_ID : null,
    };
  }

  // Verify payment (frontend callback)
  static async verify({
    orderId,
    gatewayName,
    gatewayOrderId,
    gatewayPaymentId,
    signature,
  }) {
    const gateway = registry[gatewayName];
    if (!gateway) throw new Error(`Unknown gateway: ${gatewayName}`);

    // Find payment row
    const [payments] = await db.execute(
      "SELECT * FROM payments WHERE gateway_order_id = ? AND gateway = ?",
      [gatewayOrderId, gatewayName],
    );
    if (!payments.length) throw new Error("Payment record not found");
    const payment = payments[0];

    // Already paid? Skip
    if (payment.status === "paid") {
      return { success: true, alreadyPaid: true, orderId: payment.order_id };
    }

    // Verify signature (Razorpay) or trust (Cashfree — webhook handles)
    const isValid =
      gatewayName === "razorpay"
        ? gateway.verifyPayment({
            razorpay_order_id: gatewayOrderId,
            razorpay_payment_id: gatewayPaymentId,
            razorpay_signature: signature,
          })
        : true; // Cashfree verified via webhook

    if (!isValid) {
      await db.execute("UPDATE payments SET status = ? WHERE id = ?", [
        "failed",
        payment.id,
      ]);
      throw new Error("Invalid payment signature");
    }

    // Mark paid
    await this.markPaid({
      paymentId: payment.id,
      orderId: payment.order_id,
      gatewayPaymentId,
      signature,
      gatewayName,
    });

    return { success: true, orderId: payment.order_id, paymentId: payment.id };
  }

  // Webhook handler (generic)
  static async handleWebhook({
    gatewayName,
    rawBody,
    signature,
    timestamp,
    payload,
  }) {
    const gateway = registry[gatewayName];
    if (!gateway) throw new Error(`Unknown gateway: ${gatewayName}`);

    // Verify signature
    const isValid = gateway.verifyWebhook(rawBody, signature, timestamp);
    if (!isValid) {
      await db.execute(
        `INSERT INTO webhook_logs (gateway, event_type, payload, signature, signature_valid, status, error_message)
         VALUES (?, ?, ?, ?, FALSE, 'failed', 'Invalid signature')`,
        [
          gatewayName,
          payload?.event || payload?.type || "unknown",
          JSON.stringify(payload),
          signature,
        ],
      );
      throw new Error("Invalid webhook signature");
    }

    // Parse normalized event
    const event = gateway.parseWebhook(payload);
    if (!event) {
      await db.execute(
        `INSERT INTO webhook_logs (gateway, event_type, payload, signature, signature_valid, status)
         VALUES (?, 'unparseable', ?, ?, TRUE, 'ignored')`,
        [gatewayName, JSON.stringify(payload), signature],
      );
      return { ignored: true };
    }

    // Log webhook
    await db.execute(
      `INSERT INTO webhook_logs 
       (gateway, event_type, gateway_event_id, payload, signature, signature_valid, status)
       VALUES (?, ?, ?, ?, ?, TRUE, 'received')`,
      [
        gatewayName,
        event.eventType,
        event.gatewayEventId,
        JSON.stringify(event.raw),
        signature,
      ],
    );

    // Find payment by gateway_order_id
    const [payments] = await db.execute(
      "SELECT * FROM payments WHERE gateway_order_id = ? AND gateway = ?",
      [event.orderId, gatewayName],
    );
    if (!payments.length) {
      await db.execute(
        "UPDATE webhook_logs SET status = ? WHERE gateway_event_id = ?",
        ["ignored", event.gatewayEventId],
      );
      return { ignored: true };
    }

    const payment = payments[0];

    if (event.status === "paid" && payment.status !== "paid") {
      await this.markPaid({
        paymentId: payment.id,
        orderId: payment.order_id,
        gatewayPaymentId: event.paymentId,
        signature,
        gatewayName,
        rawResponse: event.raw,
      });
    } else if (event.status === "failed" && payment.status === "pending") {
      await db.execute("UPDATE payments SET status = ? WHERE id = ?", [
        "failed",
        payment.id,
      ]);
    }

    await db.execute(
      "UPDATE webhook_logs SET status = ? WHERE gateway_event_id = ?",
      ["processed", event.gatewayEventId],
    );

    return { processed: true, orderId: payment.order_id };
  }

  // Shared: mark payment paid + update order
  static async markPaid({
    paymentId,
    orderId,
    gatewayPaymentId,
    signature,
    gatewayName,
    rawResponse,
  }) {
    await db.execute(
      `UPDATE payments SET status = 'paid', gateway_payment_id = ?, gateway_signature = ?, 
       gateway_response = ?, paid_at = NOW() WHERE id = ?`,
      [
        gatewayPaymentId,
        signature,
        JSON.stringify(rawResponse || {}),
        paymentId,
      ],
    );

    await db.execute(
      `UPDATE orders SET payment_status = 'paid', status = 'confirmed', paid_at = NOW(),
       payment_id = ? WHERE id = ?`,
      [gatewayPaymentId, orderId],
    );

    // Fire invoice email (existing function)
    try {
      require("../controllers/orderController")
        .sendInvoiceAfterSuccess(orderId)
        .catch((e) => console.error("Invoice email error:", e.message));
    } catch (e) {}
  }
}

module.exports = PaymentService;
