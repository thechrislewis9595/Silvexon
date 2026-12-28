const db = require("../config/db");
const PaymentService = require("../services/paymentService");

exports.initiate = async (req, res) => {
  try {
    const { orderId, amount, gateway } = req.body;
    const userId = req.user.id;

    if (!orderId || !amount || !gateway) {
      return res.status(400).json({
        success: false,
        message: "orderId, amount and gateway are required",
      });
    }

    const [users] = await db.execute(
      "SELECT email, mobile FROM users WHERE id = ?",
      [userId],
    );
    const user = users[0] || {};

    const result = await PaymentService.initiate({
      orderId,
      userId,
      amount,
      gatewayName: gateway,
      userEmail: user.email,
      userPhone: user.mobile,
    });

    res.json({ success: true, data: result });
  } catch (error) {
    console.error("Payment initiate error:", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.verify = async (req, res) => {
  try {
    const { orderId, gateway, gatewayOrderId, gatewayPaymentId, signature } =
      req.body;

    if (!gateway || !gatewayOrderId) {
      return res.status(400).json({
        success: false,
        message: "gateway and gatewayOrderId are required",
      });
    }

    const result = await PaymentService.verify({
      orderId,
      gatewayName: gateway,
      gatewayOrderId,
      gatewayPaymentId,
      signature,
    });

    res.json({ success: true, data: result });
  } catch (error) {
    console.error("Payment verify error:", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getStatus = async (req, res) => {
  try {
    const { orderId } = req.params;

    const [payments] = await db.execute(
      "SELECT * FROM payments WHERE order_id = ? ORDER BY id DESC",
      [orderId],
    );

    res.json({ success: true, payments });
  } catch (error) {
    console.error("Payment status error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
